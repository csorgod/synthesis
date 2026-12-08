// Contrato C0: erro tipado que toda operação dos serviços usa ao falhar.
// As telas escolhem o estado de erro pelo `code`, nunca pelo texto.

export type ServiceErrorCode =
  'INSUFFICIENT_CREDITS' | 'SIMULATED_FAILURE' | 'STORAGE_FULL' | 'NOT_FOUND' | 'VALIDATION';

export type SuggestedActionKind = 'buy-credits' | 'upgrade' | 'restore-demo' | 'retry' | 'go-to';

export interface SuggestedAction {
  kind: SuggestedActionKind;
  label: string;
  route?: string;
}

export interface FieldError {
  field: string;
  message: string;
}

export interface ServiceErrorInit {
  code: ServiceErrorCode;
  message: string;
  area?: string;
  action?: SuggestedAction;
  fields?: FieldError[];
}

// Erros que a pessoa pode resolver na própria tela (tentar de novo, restaurar, comprar).
const RETRYABLE_CODES: readonly ServiceErrorCode[] = [
  'INSUFFICIENT_CREDITS',
  'SIMULATED_FAILURE',
  'STORAGE_FULL',
  'VALIDATION',
];

export class ServiceError extends Error {
  readonly code: ServiceErrorCode;
  readonly area?: string;
  readonly action?: SuggestedAction;
  readonly fields?: FieldError[];

  constructor(init: ServiceErrorInit) {
    super(init.message);
    this.name = 'ServiceError';
    this.code = init.code;
    this.area = init.area;
    this.action = init.action;
    this.fields = init.fields;
  }

  /** Verdadeiro quando a tela pode oferecer uma ação de recuperação. */
  get retryable(): boolean {
    return RETRYABLE_CODES.includes(this.code);
  }
}

export function isServiceError(value: unknown): value is ServiceError {
  return value instanceof ServiceError;
}

export function simulatedFailure(area: string): ServiceError {
  return new ServiceError({
    code: 'SIMULATED_FAILURE',
    area,
    message: 'Não conseguimos carregar estes dados.',
    action: { kind: 'retry', label: 'Tentar de novo' },
  });
}

export function storageFull(area: string): ServiceError {
  return new ServiceError({
    code: 'STORAGE_FULL',
    area,
    message:
      'O navegador não tem mais espaço para guardar seus dados. Restaure a demonstração para liberar espaço.',
    action: { kind: 'restore-demo', label: 'Restaurar demonstração' },
  });
}

export function notFound(area: string, message: string, action?: SuggestedAction): ServiceError {
  return new ServiceError({ code: 'NOT_FOUND', area, message, action });
}

export function validationError(
  area: string,
  message: string,
  fields?: FieldError[],
): ServiceError {
  return new ServiceError({ code: 'VALIDATION', area, message, fields });
}

/**
 * Registra um erro previsto no console com `console.warn`, só com o código e a área.
 * `console.error` fica para erros inesperados, que devem fazer os testes falharem.
 */
export function logServiceError(error: ServiceError): void {
  console.warn(`[synthesis] ${error.code} na área ${error.area ?? 'desconhecida'}`);
}
