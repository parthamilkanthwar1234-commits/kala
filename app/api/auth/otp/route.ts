import { NextRequest, NextResponse } from "next/server";
import { getOtpProvider } from "@/lib/auth/otp-provider";

export async function POST(req: NextRequest) {
  try {
    const { action, phone, otp } = await req.json();
    const provider = getOtpProvider();

    if (action === "send") {
      if (!phone) {
        return NextResponse.json({ success: false, message: "Phone number required" }, { status: 400 });
      }
      const result = await provider.sendOtp(phone);
      return NextResponse.json(result);
    }

    if (action === "verify") {
      if (!phone || !otp) {
        return NextResponse.json({ success: false, message: "Phone and OTP required" }, { status: 400 });
      }
      const result = await provider.verifyOtp(phone, otp);
      return NextResponse.json(result);
    }

    return NextResponse.json({ success: false, message: "Invalid action" }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}
