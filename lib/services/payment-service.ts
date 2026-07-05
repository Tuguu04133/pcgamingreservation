import type { PaymentMethod } from "@/lib/repositories/types";

export function getPaymentLabel(method: PaymentMethod) {
  switch (method) {
    case "qpay":
      return "QPay туршилт";
    case "socialpay":
      return "SocialPay туршилт";
    case "bank_transfer":
      return "Банк шилжүүлэг";
  }
}
