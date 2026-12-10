
import { NextResponse } from "next/server";
import {
  verifyCredentials,
  createSession,
  SESSION_COOKIE,
  SESSION_DURATION,
} from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    if (
      request.headers.get("origin") !==
      new URL(request.url).origin
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid origin" },
        { status: 403 }
      );
    }

    const { email, password } = await request.json();

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email ||
      !password ||
      email.length > 254 ||
      password.length > 256
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Enter valid email and password",
        },
        { status: 400 }
      );
    }

    const valid = await verifyCredentials(
      email,
      password
    );

    if (!valid) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email or password",
        },
        { status: 401 }
      );
    }

    const token = await createSession(email.trim());

    const response = NextResponse.json({
      success: true,
      message: "Login successful",
    });

    response.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: SESSION_DURATION,
      path: "/",
    });

    return response;
  } catch {
    console.error("Admin login failed");

    return NextResponse.json(
      {
        success: false,
        message: "Login failed. Please try again.",
      },
      { status: 500 }
    );
  }
}
