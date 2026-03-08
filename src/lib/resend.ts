import { Resend } from "resend";

let resendClient: Resend | null = null;

export function getResend() {
  if (!resendClient) {
    const key = process.env.RESEND_API_KEY;
    if (!key) {
      // During build or if not configured, we return a dummy or throw on use
      // For Next.js build, we should probably just return null and handle it in the route
      return null;
    }
    resendClient = new Resend(key);
  }
  return resendClient;
}
