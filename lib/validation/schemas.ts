import { z } from "zod";

export const reservationSchema = z.object({
  customerName: z.string().min(2, "Хэрэглэгчийн нэр шаардлагатай"),
  phone: z.string().min(6, "Утасны дугаар шаардлагатай"),
  email: z.string().email("Зөв имэйл оруулна уу"),
  branch: z.string().min(2, "Салбар шаардлагатай"),
  seatIds: z.array(z.string().min(1)).min(1, "Доод тал нь нэг суудал сонгоно уу"),
  packageName: z.string().min(2, "Пакет шаардлагатай"),
  startsAt: z.string().min(1, "Эхлэх цаг шаардлагатай"),
  endsAt: z.string().min(1, "Дуусах цаг шаардлагатай"),
  amount: z.coerce.number().positive("Дүн 0-ээс их байх ёстой"),
  paymentMethod: z.enum(["qpay", "socialpay", "bank_transfer"]),
});

export const loginSchema = z.object({
  email: z.string().email("Зөв имэйл оруулна уу"),
  password: z.string().min(6, "Нууц үг шаардлагатай"),
});
