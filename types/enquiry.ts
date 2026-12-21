export interface ContactEnquiryPayload {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
  hp_field?: string;
}

export interface HealthCheckReportPayload {
  name: string;
  email: string;
  company: string;
  service: string;
  lead_type: 'health_checked_client';
  score: number;
  band_title: string;
  band_text: string;
  risks: string[];
  priorities: string[];
  timeline: string;
  message: string;
}

export interface PhpApiResponse {
  success: boolean;
  message: string;
  email_id?: string;
  status?: string;
  ok?: boolean;
}

export interface PhpHealthStatus {
  status: string;
  endpoint: string;
  message: string;
  php_version?: string;
  curl_available?: boolean;
  resend_configured?: boolean;
  timestamp?: string;
}
