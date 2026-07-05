import { mockNotificationRepository, mockReceiptRepository, mockReservationRepository } from "@/lib/repositories/mock";
import type { PaymentMethod, Reservation } from "@/lib/repositories/types";
import { reservationSchema } from "@/lib/validation/schemas";

const makeReceiptNumber = () => `RC-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

export async function createReservation(input: unknown, userId = "usr_customer") {
  const payload = reservationSchema.parse(input);
  const reservation = await mockReservationRepository.create({
    userId,
    customerName: payload.customerName,
    phone: payload.phone,
    email: payload.email,
    branch: payload.branch,
    seatIds: payload.seatIds,
    packageName: payload.packageName,
    startsAt: payload.startsAt,
    endsAt: payload.endsAt,
    amount: payload.amount,
    status: "confirmed",
    paymentMethod: payload.paymentMethod as PaymentMethod,
    receiptId: undefined,
    qrCodeId: undefined,
  });

  const receipt = await mockReceiptRepository.create({
    reservationId: reservation.id,
    receiptNumber: makeReceiptNumber(),
    amount: reservation.amount,
    paymentMethod: reservation.paymentMethod,
    lines: [
      { label: "Customer", value: reservation.customerName },
      { label: "Branch", value: reservation.branch },
      { label: "Seats", value: reservation.seatIds.join(", ") },
      { label: "Package", value: reservation.packageName },
    ],
  });

  await mockReservationRepository.update(reservation.id, {
    receiptId: receipt.id,
    qrCodeId: `qr_${reservation.id}`,
  });

  await mockNotificationRepository.create({
    userId: reservation.userId,
    type: "confirmed",
    title: "Захиалга батлагдлаа",
    message: `Таны захиалга ${reservation.id} баталгаажлаа.`,
  });

  return { reservation: (await mockReservationRepository.findById(reservation.id)) as Reservation, receipt };
}
