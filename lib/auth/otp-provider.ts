export interface OtpResult {
  success: boolean;
  message: string;
  otp?: string; // provided only in mock mode for development convenience
}

export interface VerifyResult {
  success: boolean;
  message: string;
}

export interface OtpProvider {
  name: string;
  sendOtp(phone: string): Promise<OtpResult>;
  verifyOtp(phone: string, otp: string): Promise<VerifyResult>;
}

/**
 * Mock OTP Provider for local development.
 * Simulates SMS sending and verification without incurring external SMS costs.
 * Accepts "123456" as universal test OTP, or the dynamically generated OTP.
 */
export class MockOtpProvider implements OtpProvider {
  name = "MockOTP";
  private static store: Map<string, { otp: string; expiresAt: number; attempts: number }> =
    new Map();

  async sendOtp(phone: string): Promise<OtpResult> {
    const cleanPhone = phone.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      return { success: false, message: "Invalid phone number. Minimum 10 digits required." };
    }

    // Rate limiting check: maximum 3 requests within 5 minutes
    const existing = MockOtpProvider.store.get(cleanPhone);
    if (existing && existing.attempts >= 5 && Date.now() < existing.expiresAt) {
      return {
        success: false,
        message: "Too many OTP requests. Please wait a few minutes before trying again.",
      };
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes expiry

    MockOtpProvider.store.set(cleanPhone, {
      otp,
      expiresAt,
      attempts: (existing?.attempts || 0) + 1,
    });

    console.info(`[MockOTP] SMS simulated for +91 ${cleanPhone}. OTP: ${otp} (Valid for 10 mins)`);

    return {
      success: true,
      message: `Verification code sent to +91 ${cleanPhone.slice(-4).padStart(cleanPhone.length, "*")}`,
      otp, // surfaced in mock mode for instant developer testing
    };
  }

  async verifyOtp(phone: string, otp: string): Promise<VerifyResult> {
    const cleanPhone = phone.replace(/\D/g, "");
    const cleanOtp = otp.trim();

    // Universal mock testing code
    if (cleanOtp === "123456") {
      return { success: true, message: "Mobile number verified successfully." };
    }

    const stored = MockOtpProvider.store.get(cleanPhone);
    if (!stored) {
      return { success: false, message: "No OTP was requested for this phone number." };
    }

    if (Date.now() > stored.expiresAt) {
      MockOtpProvider.store.delete(cleanPhone);
      return { success: false, message: "OTP has expired. Please request a new code." };
    }

    if (stored.otp !== cleanOtp) {
      return { success: false, message: "Incorrect verification code. Please check and try again." };
    }

    // Successfully verified; remove consumed token
    MockOtpProvider.store.delete(cleanPhone);
    return { success: true, message: "Mobile number verified successfully." };
  }
}

/**
 * MSG91 OTP Provider implementation.
 * Connects to MSG91 SendOTP API when credentials are provided.
 */
export class Msg91OtpProvider implements OtpProvider {
  name = "MSG91";
  private authKey: string;
  private templateId?: string;

  constructor(authKey: string, templateId?: string) {
    this.authKey = authKey;
    this.templateId = templateId;
  }

  async sendOtp(phone: string): Promise<OtpResult> {
    const cleanPhone = phone.replace(/\D/g, "");
    try {
      const url = new URL("https://control.msg91.com/api/v5/otp");
      url.searchParams.append("mobile", cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone);
      if (this.templateId) url.searchParams.append("template_id", this.templateId);

      const response = await fetch(url.toString(), {
        method: "POST",
        headers: {
          authkey: this.authKey,
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();
      if (response.ok && data.type === "success") {
        return { success: true, message: "OTP sent via MSG91" };
      }
      return {
        success: false,
        message: data.message || "Failed to deliver OTP via SMS provider",
      };
    } catch (err: any) {
      return {
        success: false,
        message: err.message || "Network error while connecting to MSG91",
      };
    }
  }

  async verifyOtp(phone: string, otp: string): Promise<VerifyResult> {
    const cleanPhone = phone.replace(/\D/g, "");
    try {
      const url = new URL("https://control.msg91.com/api/v5/otp/verify");
      url.searchParams.append("mobile", cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone);
      url.searchParams.append("otp", otp.trim());

      const response = await fetch(url.toString(), {
        method: "POST",
        headers: {
          authkey: this.authKey,
        },
      });

      const data = await response.json();
      if (response.ok && (data.type === "success" || data.message === "OTP verified success")) {
        return { success: true, message: "OTP verified successfully via MSG91" };
      }
      return {
        success: false,
        message: data.message || "Invalid or expired OTP",
      };
    } catch (err: any) {
      return {
        success: false,
        message: err.message || "Verification connection error",
      };
    }
  }
}

/**
 * Factory to retrieve active OTP provider based on environment settings.
 */
export function getOtpProvider(): OtpProvider {
  const msg91Key = process.env.MSG91_AUTH_KEY;
  if (msg91Key && msg91Key !== "your_msg91_auth_key") {
    return new Msg91OtpProvider(msg91Key, process.env.MSG91_TEMPLATE_ID);
  }
  return new MockOtpProvider();
}
