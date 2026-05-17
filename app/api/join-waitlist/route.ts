import { NextRequest, NextResponse } from "next/server";
import { ApiResponse } from "@/types/common";
import { WaitlistForm } from "@/types/waitlist";
import { Resend } from "resend";
import { waitlistFormSchema } from "@/schemas/form";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse<WaitlistForm>>> {
  try {
    const body = await request.json();
    const result = waitlistFormSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          message: "Validation error",
          status: 400,
          data: null,
        },
        { status: 400 },
      );
    }

    const { data, error } = await resend.contacts.create({
      email: result.data.email,
      firstName: result.data.firstName,
      lastName: result.data.lastName,
      properties: {
        businessType: result.data.businessType,
      },
    });

    if (error) throw new Error(error.message);

    return NextResponse.json(
      {
        message: `Welcome aboard, ${result.data.firstName} ${result.data.lastName}! 🎉`,
        status: 201,
        data: result.data,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Something went wrong", status: 500, data: null }, { status: 500 });
  }
}
