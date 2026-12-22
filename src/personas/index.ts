import type { LearnLesson } from '../learn-content';
import { financePersonaPack } from './finance';

export type PersonaId = 'default' | 'finance' | 'marketing' | 'product';

export type PersonaOption = {
  id: PersonaId;
  label: string;
  description: string;
};

export type PersonaContext = {
  persona: PersonaId;
  companyName?: string | null;
  companyWebsite?: string | null;
};

export type ResolvedCompanyContext = {
  companyName: string;
  companyDomain: string;
  isCustomCompany: boolean;
};

export const DEFAULT_COMPANY_NAME = 'Kestrel Facilities';
export const DEFAULT_COMPANY_DOMAIN = 'kestrel.example';

export const PERSONA_OPTIONS: PersonaOption[] = [
  { id: 'finance', label: 'Finance', description: 'Budget vs Actuals, variance tracking, and close workflows' },
  { id: 'marketing', label: 'Marketing', description: 'Campaign planning, reporting, and creative assets' },
  { id: 'product', label: 'Product', description: 'Discovery, specs, prototypes, and launch workflows' },
  { id: 'default', label: 'General', description: 'The standard Replit 101 track for everyone' },
];

export type LessonOverride =
  | Partial<LearnLesson>
  | ((base: LearnLesson, company: ResolvedCompanyContext) => LearnLesson);

export type PersonaPack = Partial<Record<string, LessonOverride>>;

const PERSONA_PACKS: Record<PersonaId, PersonaPack> = {
  default: {},
  finance: financePersonaPack,
  marketing: {},
  product: {},
};

const VALID_PERSONAS = new Set<string>(['default', 'finance', 'marketing', 'product']);

export function isPersonaId(value: unknown): value is PersonaId {
  return typeof value === 'string' && VALID_PERSONAS.has(value);
}

export function personaLabel(persona: PersonaId): string {
  return PERSONA_OPTIONS.find((option) => option.id === persona)?.label ?? 'General';
}

export function parsePersonaParam(search: string): PersonaId | undefined {
  const raw = new URLSearchParams(search).get('persona')?.trim().toLowerCase();
  return isPersonaId(raw) ? raw : undefined;
}

export function normalizeCompanyDomain(website?: string | null): string {
  if (!website) return DEFAULT_COMPANY_DOMAIN;
  const cleaned = website
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .split(/[/?#]/)[0]
    ?.trim()
    .toLowerCase();
  return cleaned || DEFAULT_COMPANY_DOMAIN;
}

export function resolveCompanyContext(companyName?: string | null, companyWebsite?: string | null): ResolvedCompanyContext {
  const trimmedName = companyName?.trim() ?? '';
  const isCustomCompany = trimmedName.length > 0 && trimmedName.toLowerCase() !== DEFAULT_COMPANY_NAME.toLowerCase();
  return {
    companyName: trimmedName || DEFAULT_COMPANY_NAME,
    companyDomain: normalizeCompanyDomain(companyWebsite),
    isCustomCompany,
  };
}

export function applyCompanyTokens(
  text: string,
  company: ResolvedCompanyContext,
  options: { boldCompany?: boolean } = {},
): string {
  const companyDisplay = options.boldCompany ? `**${company.companyName}**` : company.companyName;
  return text
    .replace(/\{\{COMPANY\}\}/g, companyDisplay)
    .replace(/\{\{DOMAIN\}\}/g, company.companyDomain);
}

export function resolveLesson(
  lessonId: string,
  baseLesson: LearnLesson,
  context: PersonaId | PersonaContext,
): LearnLesson {
  const persona = typeof context === 'string' ? context : context.persona;
  if (persona === 'default') return baseLesson;
  const override = PERSONA_PACKS[persona]?.[lessonId];
  if (!override) return baseLesson;
  const company = typeof context === 'string'
    ? resolveCompanyContext()
    : resolveCompanyContext(context.companyName, context.companyWebsite);
  return typeof override === 'function' ? override(baseLesson, company) : { ...baseLesson, ...override };
}
