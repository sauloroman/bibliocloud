export class RegexAdapter {
  public static readonly email = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  public static readonly isbn13Digits = /^97[89]\d{10}$/;
  public static readonly enrollmentCode = /^[a-zA-Z0-9-]{4,20}$/;
  public static readonly phone = /^\+?[\d\s()-]{7,20}$/;
  public static readonly mongoId = /^[a-f\d]{24}$/i;
  public static readonly multipleSpaces = /\s+/g;
  public static readonly regexSpecialChars = /[.*+?^${}()|[\]\\]/g;

  public static isEmail(value: string): boolean {
    return RegexAdapter.email.test(value);
  }

  public static isIsbn13(value: string): boolean {
    const cleanCode = value.replace(/[-\s]/g, '');
    return RegexAdapter.isbn13Digits.test(cleanCode);
  }

  public static isEnrollmentCode(value: string): boolean {
    return RegexAdapter.enrollmentCode.test(value);
  }

  public static isPhone(value: string): boolean {
    return RegexAdapter.phone.test(value);
  }

  public static isMongoId(value: string): boolean {
    return RegexAdapter.mongoId.test(value);
  }

  public static normalizeSpaces(value: string): string {
    return value.trim().replace(RegexAdapter.multipleSpaces, ' ');
  }

  public static escapeRegex(value: string): string {
    return value.replace(RegexAdapter.regexSpecialChars, '\\$&');
  }
}
