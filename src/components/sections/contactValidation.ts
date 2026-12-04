export interface ContactValues {
  name: string;
  email: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const contactMessages = {
  nameRequired: 'Please enter your name.',
  emailRequired: 'Please enter your email.',
  emailInvalid: 'Please enter a valid email, e.g. name@domain.com.',
  messageRequired: 'Please enter a message.',
} as const;

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (!values.name.trim()) errors.name = contactMessages.nameRequired;
  if (!values.email.trim()) errors.email = contactMessages.emailRequired;
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = contactMessages.emailInvalid;
  if (!values.message.trim()) errors.message = contactMessages.messageRequired;
  return errors;
}
