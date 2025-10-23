/**
 * Valida email
 */
export const isValidEmail = (email: string): boolean => {
  if (!email) return false;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Valida CPF
 */
export const isValidCPF = (cpf: string): boolean => {
  if (!cpf) return false;

  // Remove caracteres não numéricos
  const cleaned = cpf.replace(/\D/g, '');

  // Verifica se tem 11 dígitos
  if (cleaned.length !== 11) return false;

  // Verifica se todos os dígitos são iguais (CPF inválido)
  if (/^(\d)\1{10}$/.test(cleaned)) return false;

  // Valida primeiro dígito verificador
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cleaned.charAt(i)) * (10 - i);
  }
  let digit = 11 - (sum % 11);
  if (digit >= 10) digit = 0;
  if (digit !== parseInt(cleaned.charAt(9))) return false;

  // Valida segundo dígito verificador
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cleaned.charAt(i)) * (11 - i);
  }
  digit = 11 - (sum % 11);
  if (digit >= 10) digit = 0;
  if (digit !== parseInt(cleaned.charAt(10))) return false;

  return true;
};

/**
 * Valida telefone brasileiro
 */
export const isValidPhone = (phone: string): boolean => {
  if (!phone) return false;

  const cleaned = phone.replace(/\D/g, '');

  // Valida telefone celular (11 dígitos) ou fixo (10 dígitos)
  return cleaned.length === 10 || cleaned.length === 11;
};

/**
 * Valida RG
 */
export const isValidRG = (rg: string): boolean => {
  if (!rg) return false;

  const cleaned = rg.replace(/\D/g, '');

  // RG geralmente tem entre 7 e 9 dígitos
  return cleaned.length >= 7 && cleaned.length <= 9;
};

/**
 * Valida se campo está vazio
 */
export const isRequired = (value: string | null | undefined): boolean => {
  if (value === null || value === undefined) return false;
  return value.trim().length > 0;
};

/**
 * Valida comprimento mínimo
 */
export const minLength = (value: string, min: number): boolean => {
  if (!value) return false;
  return value.trim().length >= min;
};

/**
 * Valida comprimento máximo
 */
export const maxLength = (value: string, max: number): boolean => {
  if (!value) return true;
  return value.trim().length <= max;
};

/**
 * Valida número
 */
export const isNumber = (value: string): boolean => {
  if (!value) return false;
  return !isNaN(Number(value));
};

/**
 * Valida número positivo
 */
export const isPositiveNumber = (value: string): boolean => {
  if (!isNumber(value)) return false;
  return Number(value) > 0;
};

/**
 * Valida data
 */
export const isValidDate = (dateString: string): boolean => {
  if (!dateString) return false;

  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date.getTime());
};

/**
 * Valida se data não é futura
 */
export const isNotFutureDate = (dateString: string): boolean => {
  if (!isValidDate(dateString)) return false;

  const date = new Date(dateString);
  const now = new Date();

  return date <= now;
};

/**
 * Valida URL
 */
export const isValidURL = (url: string): boolean => {
  if (!url) return false;

  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};
