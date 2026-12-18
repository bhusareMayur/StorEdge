import { CONTACT } from '../data/siteData';

export interface EnquiryPayload {
  source: 'Home Quick Quote' | 'Contact Quote Form';
  name: string;
  phone: string;
  service: string;
  city: string;
  email?: string;
  duration?: string;
  message?: string;
}

export type SubmitEnquiryResult =
  | { ok: true }
  | { ok: false; reason: 'missing_key' | 'api_error'; error: string };

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

/** Builds pre-filled WhatsApp and mailto fallback URLs for an enquiry. */
export function buildEnquiryFallbackLinks(payload: EnquiryPayload) {
  const lines = [
    `New warehousing enquiry — ${CONTACT.company} (${payload.source})`,
    `Name: ${payload.name}`,
    `Phone: ${payload.phone}`,
    ...(payload.email ? [`Email: ${payload.email}`] : []),
    `Service: ${payload.service || 'Not selected'}`,
    `City: ${payload.city}`,
    ...(payload.duration ? [`Duration: ${payload.duration}`] : []),
    ...(payload.message ? [`Message: ${payload.message}`] : []),
  ];
  const encodedText = encodeURIComponent(lines.join('\n'));
  const subject = encodeURIComponent(
    `${payload.source} — ${payload.name || CONTACT.company}`
  );

  return {
    whatsappUrl: `${CONTACT.whatsapp}?text=${encodedText}`,
    mailtoUrl: `mailto:${CONTACT.email}?subject=${subject}&body=${encodedText}`,
  };
}

/** Submits a quote enquiry via Web3Forms to the configured recipient email. */
export async function submitEnquiryToWeb3Forms(
  payload: EnquiryPayload
): Promise<SubmitEnquiryResult> {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();

  if (!accessKey) {
    return {
      ok: false,
      reason: 'missing_key',
      error:
        'Direct email submission is not configured yet. Please send your enquiry via WhatsApp or Email below.',
    };
  }

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `New ${payload.source} — ${payload.name} (${payload.city})`,
        from_name: `${CONTACT.company} Website`,
        to: CONTACT.email,
        ...(payload.email ? { replyto: payload.email } : {}),
        source: payload.source,
        name: payload.name,
        phone: payload.phone,
        email: payload.email || 'Not provided',
        service: payload.service,
        city: payload.city,
        duration: payload.duration || 'Not specified',
        message: payload.message || '-',
      }),
    });

    const data = (await response.json()) as { success?: boolean; message?: string };

    if (!response.ok || !data.success) {
      return {
        ok: false,
        reason: 'api_error',
        error:
          data.message ||
          'We could not send your enquiry automatically. Please use WhatsApp or Email below.',
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      reason: 'api_error',
      error:
        'Network error while sending your enquiry. Please use WhatsApp or Email below.',
    };
  }
}
