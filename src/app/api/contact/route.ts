import { contactLimits, inquiryOptions } from '@/lib/contact-form';
import { createContact, isBotSubmission, readSubmission, submissionResult, validEmail } from './contact-server';

type Inquiry = typeof inquiryOptions[number];

const websiteTag = 'website';
// All three enquiry choices currently use the same CRM tag.
const inquiryTags: Record<Inquiry, string> = {
  'Done-for-you': websiteTag,
  'Done-with-you': websiteTag,
  Other: websiteTag,
};

function isInquiry(value: unknown): value is Inquiry {
  return inquiryOptions.some((option) => option === value);
}

function validName(value: unknown, limit: number) {
  if (typeof value !== 'string' || value.length > limit || /[\p{Cc}\p{Cs}\p{Zl}\p{Zp}]/u.test(value)) {
    return null;
  }

  const name = value.trim();
  return /[\p{L}\p{N}]/u.test(name) ? name : null;
}

export async function POST(req: Request) {
  const body = await readSubmission(req);
  if (body instanceof Response) return body;
  if (isBotSubmission(body)) return submissionResult();

  const firstName = validName(body.firstName, contactLimits.firstName);
  const lastName = validName(body.lastName, contactLimits.lastName);
  const email = validEmail(body.email);
  const message = body.message;
  const selections = body.inquiryType === undefined ? [] : body.inquiryType;

  if (!firstName || !lastName || !email ||
      typeof message !== 'string' || !message.trim() || message.length > contactLimits.message ||
      !Array.isArray(selections) || selections.length > inquiryOptions.length ||
      !selections.every(isInquiry)) {
    return submissionResult(400);
  }

  const enquiries = [...new Set(selections)];
  return createContact({
    firstName,
    lastName,
    email,
    source: 'website',
    tags: [...new Set([websiteTag, ...enquiries.map((enquiry) => inquiryTags[enquiry])])],
    customFields: [
      { key: 'inquiry_type', field_value: enquiries.join(', ') },
      { key: 'message', field_value: message },
    ],
  });
}
