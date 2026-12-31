// Limpeza e conferência de e-mail e telefone, usadas pelos formulários do site.
const VALID_DDDS = new Set([
  11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24, 27, 28, 31, 32, 33, 34, 35, 37, 38, 41, 42, 43,
  44, 45, 46, 47, 48, 49, 51, 53, 54, 55, 61, 62, 63, 64, 65, 66, 67, 68, 69, 71, 73, 74, 75, 77,
  79, 81, 82, 83, 84, 85, 86, 87, 88, 89, 91, 92, 93, 94, 95, 96, 97, 98, 99,
]);

// Só tira espaços e maiúsculas. Apagar outros caracteres trocaria o endereço por um
// que não existe, sem a pessoa ver: o que está errado vira erro em validateEmail.
export function sanitizeEmailInput(raw: string): string {
  return raw.replace(/\s+/g, '').toLowerCase();
}

// Só ASCII, como o FILTER_VALIDATE_EMAIL do api/contato.php.
const EMAIL_PATTERN =
  /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$/;

export function validateEmail(email: string): string {
  if (EMAIL_PATTERN.test(email)) return '';
  const withoutAccents = email.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (withoutAccents !== email && EMAIL_PATTERN.test(withoutAccents)) {
    return `E-mail não leva acento nem cedilha. Seria ${withoutAccents}?`;
  }
  return 'Informe um e-mail válido, como voce@empresa.com.';
}

function isZeroEightHundredPrefix(digits: string): boolean {
  return (
    digits === '0' ||
    digits === '08' ||
    digits === '080' ||
    digits.startsWith('0800')
  );
}

export function extractPhoneDigits(raw: string): string {
  let digits = raw.replace(/\D/g, '');
  if (digits.length > 11 && digits.startsWith('55')) {
    digits = digits.slice(2);
  }
  if (!isZeroEightHundredPrefix(digits)) {
    digits = digits.replace(/^0+/, '');
  }
  // Um "55" inicial pode ser o código do país, e isso só se confirma no 12º dígito:
  // cortar antes, no limite de fixo, transformaria +55 31 9... em outro número.
  if (digits.startsWith('55')) return digits.slice(0, 11);
  const maxDigits =
    !digits.startsWith('0800') && digits.length >= 3 && /[2-5]/.test(digits.charAt(2)) ? 10 : 11;
  return digits.slice(0, maxDigits);
}

export function formatPhone(digits: string): string {
  if (!digits) return '';
  if (isZeroEightHundredPrefix(digits)) {
    if (digits.length <= 4) return digits;
    if (digits.length <= 7) return `${digits.slice(0, 4)} ${digits.slice(4)}`;
    return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7, 11)}`;
  }
  if (digits.length <= 2) return `(${digits}`;
  const isLandline = /[2-5]/.test(digits.charAt(2));
  const splitAt = isLandline ? 6 : 7;
  if (digits.length <= splitAt) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, splitAt)}-${digits.slice(splitAt)}`;
}

export function validatePhone(digits: string): string {
  if (!digits) return 'Informe seu WhatsApp ou telefone.';
  if (digits.startsWith('0800') || isZeroEightHundredPrefix(digits)) {
    if (digits.length < 11) {
      return 'Número 0800 incompleto. Informe os 11 dígitos (0800 000 0000).';
    }
    const suffix = digits.slice(4);
    if (/^(\d)\1+$/.test(suffix) || suffix === '1234567' || suffix === '7654321') {
      return 'Esse número não parece real. Confira os dígitos.';
    }
    return '';
  }
  const isLandline = /[2-5]/.test(digits.charAt(2));
  if (digits.length === 10 && /[6-8]/.test(digits[2])) {
    return 'Falta o 9 depois do DDD, como (11) 99876-5432.';
  }
  if (digits.length < (isLandline ? 10 : 11)) {
    return 'Número incompleto. Informe o DDD e o número completo.';
  }
  if (!VALID_DDDS.has(Number(digits.slice(0, 2)))) {
    return `O DDD ${digits.slice(0, 2)} não é válido. Confira o número.`;
  }
  // Mesma regra do api/contato.php: celular começa com 9, fixo de 2 a 5.
  if (!/^\d{2}(?:9\d{8}|[2-5]\d{7})$/.test(digits)) {
    return 'Esse número não parece válido. Confira o DDD e os dígitos.';
  }
  const subscriber = digits.slice(-8);
  if (/^(\d)\1+$/.test(subscriber) || subscriber === '12345678' || subscriber === '87654321') {
    return 'Esse número não parece real. Confira os dígitos.';
  }
  return '';
}
