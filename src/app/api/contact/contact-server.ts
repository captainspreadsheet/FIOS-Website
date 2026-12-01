import { domainToASCII } from 'node:url';
import { contactLimits } from '@/lib/contact-form';

const maxBodyBytes = 40 * 1024;

export function submissionResult(status = 200) {
  return Response.json({ success: status === 200 }, { status });
}

export async function readSubmission(req: Request) {
  const contentType = req.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
  if (contentType !== 'application/json') return submissionResult(415);
  if (req.headers.get('sec-fetch-site') === 'cross-site') return submissionResult(403);
  if (Number(req.headers.get('content-length')) > maxBodyBytes) return submissionResult(413);
  if (!req.body) return submissionResult(400);

  const reader = req.body.getReader();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let bytes = 0;
  let json = '';

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBodyBytes) {
        await reader.cancel().catch(() => {});
        return submissionResult(413);
      }
      json += decoder.decode(value, { stream: true });
    }

    const body: unknown = JSON.parse(json + decoder.decode());
    if (!body || typeof body !== 'object' || Array.isArray(body)) return submissionResult(400);
    return body as Record<string, unknown>;
  } catch {
    return submissionResult(400);
  } finally {
    reader.releaseLock();
  }
}

export function isBotSubmission(body: Record<string, unknown>) {
  return body.formNote !== undefined && body.formNote !== '';
}

export function validEmail(value: unknown) {
  if (typeof value !== 'string' || value.length > contactLimits.email) return null;
  const email = value.trim();
  if (!/^[^@\s]+@[^@\s]+$/u.test(email)) return null;

  const [local, domain] = email.split('@');
  const dotAtom = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/i;
  if (local.length > 64 || !dotAtom.test(local) || /[\p{C}\s/:?#%\\]/u.test(domain)) {
    return null;
  }

  const asciiDomain = domainToASCII(domain);
  const labels = asciiDomain.split('.');
  const domainLabel = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
  if (labels.length < 2 || !labels.every((label) => domainLabel.test(label))) return null;

  const address = `${local}@${asciiDomain}`;
  return address.length <= contactLimits.email ? address : null;
}

type Contact = {
  email: string;
  source: string;
  tags: string[];
  firstName?: string;
  lastName?: string;
  customFields?: { key: string; field_value: string }[];
};

export async function createContact(contact: Contact) {
  const apiKey = process.env.GHL_API_KEY;
  if (!apiKey) {
    console.error('CRM contact creation is not configured.');
    return submissionResult(503);
  }

  try {
    const response = await fetch('https://services.leadconnectorhq.com/contacts/', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        Version: '2021-07-28',
      },
      body: JSON.stringify({ ...contact, locationId: 'LiCOJ5bHoCWvmpLk4J5X' }),
      signal: AbortSignal.timeout(10000),
      redirect: 'error',
    });

    if (!response.ok) {
      console.error('CRM contact creation failed with status', response.status);
      return submissionResult(502);
    }

    return submissionResult();
  } catch {
    console.error('CRM contact request failed.');
    return submissionResult(502);
  }
}
