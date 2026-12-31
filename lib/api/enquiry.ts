import type {
  ContactEnquiryPayload,
  HealthCheckReportPayload,
  PhpApiResponse,
  PhpHealthStatus,
} from '@/types/enquiry';
import { SITE_CONFIG } from '@/lib/config/site';

const DEFAULT_TIMEOUT_MS = 18000;

/**
 * Returns the configured PHP API base URL without trailing slash.
 * Defaults to "" (same-origin) so `/api/send-enquiry.php` routes directly
 * to the Apache/PHP endpoint on Hostinger or reverse proxy.
 */
export function getPhpApiBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_PHP_API_BASE_URL || '';
  return configured.trim().replace(/\/+$/, '');
}

export function getEnquiryEndpoint(): string {
  return `${getPhpApiBaseUrl()}/api/send-enquiry.php`;
}

async function postToPhpEnquiry(
  payload: ContactEnquiryPayload | HealthCheckReportPayload
): Promise<{ responseOk: boolean; status: number; data: PhpApiResponse | null }> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);

  try {
    const res = await fetch(getEnquiryEndpoint(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-Requested-With': 'fetch',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const data = (await res.json().catch(() => null)) as PhpApiResponse | null;
    return { responseOk: res.ok, status: res.status, data };
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function submitContactEnquiry(payload: ContactEnquiryPayload): Promise<PhpApiResponse> {
  try {
    const { responseOk, status, data } = await postToPhpEnquiry(payload);
    const isSuccess = Boolean(responseOk && data && (data.success || data.status === 'success' || data.ok));

    if (isSuccess) {
      return {
        success: true,
        message:
          data?.message ||
          `Thank you! Your enquiry has been sent to ${SITE_CONFIG.email}. We reply within one business day.`,
        email_id: data?.email_id,
      };
    }

    return {
      success: false,
      message:
        data?.message ||
        `Unable to submit enquiry (Server status ${status}). Please try again or reach our team at ${SITE_CONFIG.email}.`,
    };
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return {
        success: false,
        message: `Request timed out. Please try again or contact us directly at ${SITE_CONFIG.email}.`,
      };
    }
    return {
      success: false,
      message: `Network connection error. Please try again or contact us directly at ${SITE_CONFIG.email}.`,
    };
  }
}

export async function submitHealthCheckReport(
  payload: HealthCheckReportPayload
): Promise<PhpApiResponse> {
  try {
    const { responseOk, data } = await postToPhpEnquiry(payload);
    const isSuccess = Boolean(responseOk && data && (data.success || data.status === 'success' || data.ok));

    if (isSuccess) {
      return {
        success: true,
        message: 'Success! Your full Finance Health Report has been emailed to you and unlocked below.',
        email_id: data?.email_id,
      };
    }

    return {
      success: false,
      message: data?.message || 'Notice: Could not send email copy. Your report is unlocked below.',
    };
  } catch {
    return {
      success: false,
      message: 'Notice: Network issue sending email copy. Your report is unlocked below.',
    };
  }
}

export async function checkPhpApiHealth(): Promise<PhpHealthStatus | null> {
  try {
    const res = await fetch(getEnquiryEndpoint(), {
      method: 'GET',
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return (await res.json()) as PhpHealthStatus;
  } catch {
    return null;
  }
}
