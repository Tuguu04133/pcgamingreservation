import { NextResponse } from "next/server";
import { createReservation } from "@/lib/services/reservation-service";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await createReservation(body);
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Тодорхойгүй алдаа" }, { status: 400 });
  }
}
