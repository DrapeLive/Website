export const CONTACT_LIMITS = { fullName: 120, contact: 320, message: 5000 };

export type InquiryFields = Record<keyof typeof CONTACT_LIMITS, string>;
export type InquiryErrors = Partial<Record<keyof InquiryFields, string>>;

export function isEmail(value: string) {
  return /^[^\s@<>,;:"\\]+@(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z\d](?:[a-z\d-]*[a-z\d])?$/i.test(value);
}

function isPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return /^\+?[\d ()\-.]+$/.test(value) && digits.length >= 7 && digits.length <= 15;
}

export function validateInquiry({ fullName, contact, message }: InquiryFields): InquiryErrors {
  const errors: InquiryErrors = {};
  if (fullName.length > CONTACT_LIMITS.fullName) errors.fullName = "Enter a name of 120 characters or fewer.";
  if (contact.length > CONTACT_LIMITS.contact || (!isEmail(contact) && !isPhone(contact))) {
    errors.contact = "Enter a valid email address or phone number. For international numbers, include the country code.";
  }
  if (!message) {
    errors.message = "Tell us a little about what you want to build.";
  } else if (message.length > CONTACT_LIMITS.message) {
    errors.message = "Keep your project description to 5,000 characters or fewer.";
  }
  return errors;
}
