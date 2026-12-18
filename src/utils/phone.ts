/** Маска белорусского номера: +375 (__) ___-__-__ */

export const PHONE_PREFIX = '+375 (';

/** Коды мобильных операторов и городов Беларуси */
const VALID_CODES = new Set(['25', '29', '33', '44', '17', '15', '16', '21', '22', '23']);

/** Извлекает 9 национальных цифр (код + номер) из произвольного ввода. */
export function extractNationalDigits(value: string): string {
  let digits = value.replace(/\D/g, '');
  if (digits.startsWith('375')) {
    digits = digits.slice(3);
  } else if (digits.startsWith('80') && digits.length > 9) {
    // Локальный формат: 8 029 ...
    digits = digits.slice(2);
  }
  return digits.slice(0, 9);
}

/** Форматирует до 9 национальных цифр в маску +375 (XX) XXX-XX-XX. */
export function formatBelarusPhone(national: string): string {
  const d = national.slice(0, 9);
  let out = PHONE_PREFIX;
  out += d.slice(0, 2);
  if (d.length >= 2) out += ') ';
  if (d.length > 2) out += d.slice(2, 5);
  if (d.length > 5) out += '-' + d.slice(5, 7);
  if (d.length > 7) out += '-' + d.slice(7, 9);
  return out;
}

/**
 * Обрабатывает изменение поля телефона с учётом удаления символов маски:
 * если пользователь стёр скобку/дефис/пробел, удаляем предыдущую цифру.
 */
export function nextPhoneValue(prevValue: string, rawValue: string): string {
  const prevDigits = extractNationalDigits(prevValue);
  let nextDigits = extractNationalDigits(rawValue);
  const isDeleting = rawValue.length < prevValue.length;
  if (isDeleting && nextDigits === prevDigits && prevDigits.length > 0) {
    nextDigits = prevDigits.slice(0, -1);
  }
  if (nextDigits.length === 0 && isDeleting && rawValue.length < PHONE_PREFIX.length) {
    return PHONE_PREFIX;
  }
  return formatBelarusPhone(nextDigits);
}

export function validateBelarusPhone(value: string): string | null {
  const digits = extractNationalDigits(value);
  if (digits.length === 0) return 'Укажите номер телефона.';
  if (digits.length < 9) return 'Введите номер полностью: +375 (XX) XXX-XX-XX.';
  if (!VALID_CODES.has(digits.slice(0, 2))) {
    return 'Проверьте код оператора: 25, 29, 33, 44 или городской код.';
  }
  return null;
}
