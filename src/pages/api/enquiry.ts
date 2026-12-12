import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { z } from 'astro/zod';
import { email } from '../../data/services';
import { budgets, interests, sender, siteKey } from '../../data/enquiry';

export const prerender = false;

const singleLine = (limit: number) => z.string().trim().max(limit).regex(/^[^\r\n]*$/);
const enquiry = z.object({
  name: singleLine(100).min(1),
  email: z.email().max(254),
  business: singleLine(140).optional(),
  website: singleLine(350).optional(),
  interest: z.enum(interests.map(item => item.value)),
  budget: z.enum(budgets),
  message: z.string().trim().min(1).max(4000),
  'cf-turnstile-response': z.string().min(1).max(2048)
});

function fail(status: number, error: string) {
  return Response.json({ error }, { status });
}

export const POST: APIRoute = async ({ request, url }) => {
  if (request.headers.get('origin') !== url.origin) return fail(403, 'Please use the contact page.');
  const address = request.headers.get('cf-connecting-ip') || 'local';
  const { success } = await env.ENQUIRY_LIMIT.limit({ key: address });
  if (!success) return fail(429, 'Too many attempts. Please wait a minute before trying again.');
  const size = Number(request.headers.get('content-length'));
  if (!size || size > 32000) return fail(413, 'Please shorten your enquiry.');
  const input = await request.formData().catch(() => null);
  if (!input?.get('cf-turnstile-response')) return fail(400, 'Please complete the verification before sending.');
  const result = enquiry.safeParse(Object.fromEntries(input));
  if (!result.success) return fail(400, 'Please check your name, email, service and project description.');

  const secret = (env as Env & { TURNSTILE_SECRET?: string }).TURNSTILE_SECRET;
  if (!siteKey || !secret || !email || !sender) return fail(503, 'Online enquiries are unavailable. Please email me directly.');
  const data = result.data;
  const service = interests.find(item => item.value === data.interest)!;
  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: data['cf-turnstile-response'], remoteip: address }),
      signal: AbortSignal.timeout(10000)
    });
    const check: { success: boolean; action?: string; hostname?: string } = await response.json();
    if (!response.ok || !check.success || check.action !== 'enquiry' || check.hostname !== url.hostname) {
      return fail(403, 'Verification failed. Please try again.');
    }
    await env.EMAIL.send({
      from: sender,
      to: email,
      replyTo: data.email,
      subject: 'Voxel North enquiry — ' + service.label,
      text: [
        'Name: ' + data.name, 'Email: ' + data.email, 'Business: ' + (data.business || '—'),
        'Website: ' + (data.website || '—'), 'Service: ' + service.label,
        'Budget: ' + data.budget, '', data.message
      ].join('\n')
    });
    console.info('enquiry_sent', { service: service.value.split(':')[0] });
    return Response.json({ sent: true });
  } catch {
    return fail(502, 'Delivery failed. Please try again or email me directly.');
  }
};
