import { createContact, isBotSubmission, readSubmission, submissionResult, validEmail } from '../contact-server';

export async function POST(req: Request) {
  const body = await readSubmission(req);
  if (body instanceof Response) return body;
  if (isBotSubmission(body)) return submissionResult();

  const email = validEmail(body.email);
  if (!email) return submissionResult(400);

  return createContact({ email, source: 'Fluent', tags: ['fluent-waitlist'] });
}
