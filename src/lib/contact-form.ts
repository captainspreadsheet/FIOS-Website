export const inquiryOptions = ['Done-for-you', 'Done-with-you', 'Other'] as const;

export const contactLimits = {
  firstName: 100,
  lastName: 100,
  email: 254,
  message: 5000,
} as const;
