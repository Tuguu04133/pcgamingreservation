import QRCode from "qrcode";
import { NextRequest, NextResponse } from "next/server";
import { mockReservationRepository } from "@/lib/repositories/mock";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const reservation = await mockReservationRepository.findById(id);
  if (!reservation) {
    return NextResponse.json({ error: "Захиалга олдсонгүй" }, { status: 404 });
  }

  const svg = await QRCode.toString(`reservation:${reservation.id}`, { type: "svg", margin: 1, width: 320 });
  return new NextResponse(svg, {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "no-store" },
  });
}
