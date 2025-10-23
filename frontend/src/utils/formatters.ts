import { format, formatDistanceToNow, parseISO, isValid } from 'date-fns';
import { ptBR } from 'date-fns/locale';

/**
 * Formata uma data ISO para o formato brasileiro
 */
export const formatDate = (dateString: string | null, formatStr: string = 'dd/MM/yyyy'): string => {
  if (!dateString) return '-';

  try {
    const date = parseISO(dateString);
    if (!isValid(date)) return '-';
    return format(date, formatStr, { locale: ptBR });
  } catch {
    return '-';
  }
};

/**
 * Formata uma data ISO para formato relativo (ex: "há 2 dias")
 */
export const formatDateRelative = (dateString: string | null): string => {
  if (!dateString) return 'Nunca';

  try {
    const date = parseISO(dateString);
    if (!isValid(date)) return 'Data inválida';
    return formatDistanceToNow(date, { addSuffix: true, locale: ptBR });
  } catch {
    return 'Data inválida';
  }
};

/**
 * Formata data e hora completa
 */
export const formatDateTime = (dateString: string | null): string => {
  return formatDate(dateString, "dd/MM/yyyy 'às' HH:mm");
};

/**
 * Formata telefone brasileiro
 */
export const formatPhone = (phone: string): string => {
  if (!phone) return '';

  // Remove tudo que não é número
  const cleaned = phone.replace(/\D/g, '');

  // Formato: (85) 98765-4321
  if (cleaned.length === 11) {
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7)}`;
  }

  // Formato: (85) 3456-7890
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 6)}-${cleaned.slice(6)}`;
  }

  return phone;
};

/**
 * Formata CPF
 */
export const formatCPF = (cpf: string): string => {
  if (!cpf) return '';

  // Remove tudo que não é número
  const cleaned = cpf.replace(/\D/g, '');

  // Formato: 123.456.789-00
  if (cleaned.length === 11) {
    return `${cleaned.slice(0, 3)}.${cleaned.slice(3, 6)}.${cleaned.slice(6, 9)}-${cleaned.slice(9)}`;
  }

  return cpf;
};

/**
 * Remove máscara de telefone
 */
export const unmaskPhone = (phone: string): string => {
  return phone.replace(/\D/g, '');
};

/**
 * Remove máscara de CPF
 */
export const unmaskCPF = (cpf: string): string => {
  return cpf.replace(/\D/g, '');
};

/**
 * Formata valor monetário
 */
export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
};

/**
 * Formata percentual
 */
export const formatPercentage = (value: number, decimals: number = 1): string => {
  return `${value.toFixed(decimals)}%`;
};

/**
 * Capitaliza primeira letra
 */
export const capitalize = (str: string): string => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Trunca texto com reticências
 */
export const truncate = (str: string, maxLength: number): string => {
  if (!str) return '';
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength) + '...';
};

/**
 * Formata nome próprio (primeira letra de cada palavra maiúscula)
 */
export const formatProperName = (name: string): string => {
  if (!name) return '';

  const exceptions = ['de', 'da', 'do', 'das', 'dos', 'e'];

  return name
    .toLowerCase()
    .split(' ')
    .map((word, index) => {
      // Primeira palavra sempre capitalizada
      if (index === 0) return capitalize(word);

      // Exceções permanecem minúsculas
      if (exceptions.includes(word)) return word;

      return capitalize(word);
    })
    .join(' ');
};
