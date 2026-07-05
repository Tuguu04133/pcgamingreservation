import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { NextRequest, NextResponse } from "next/server";
import { mockReceiptRepository } from "@/lib/repositories/mock";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const receipt = await mockReceiptRepository.findById(id);
  if (!receipt) {
    return NextResponse.json({ error: "Баримт олдсонгүй" }, { status: 404 });
  }

  const pdf = await PDFDocument.create();
  const page = pdf.addPage([595.28, 841.89]);
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);

  page.drawText("PC захиалгын баримт", { x: 48, y: 790, size: 22, font: bold, color: rgb(0.95, 0.96, 1) });
  page.drawText(`Баримтын дугаар: ${receipt.receiptNumber}`, { x: 48, y: 760, size: 12, font });
  page.drawText(`Дүн: ₮${receipt.amount.toLocaleString()}`, { x: 48, y: 740, size: 12, font });
  page.drawText(`Төлбөр: ${receipt.paymentMethod === "qpay" ? "QPay" : receipt.paymentMethod === "socialpay" ? "SocialPay" : "Банк шилжүүлэг"}`, { x: 48, y: 720, size: 12, font });

  let y = 680;
  for (const line of receipt.lines) {
    page.drawText(`${line.label}: ${line.value}`, { x: 48, y, size: 12, font });
    y -= 22;
  }

  const bytes = await pdf.save();
  return new NextResponse(Buffer.from(bytes), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${receipt.receiptNumber}.pdf"`,
    },
  });
}
