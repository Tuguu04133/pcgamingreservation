export type PaymentMethod = "qpay" | "socialpay" | "bank_transfer";

export type ReservationStatus = "pending" | "confirmed" | "cancelled" | "completed";

export type Role = "customer" | "receptionist" | "admin";

export type User = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: Role;
  passwordHash: string;
  createdAt: string;
};

export type Reservation = {
  id: string;
  userId: string;
  customerName: string;
  phone: string;
  email: string;
  branch: string;
  seatIds: string[];
  packageName: string;
  startsAt: string;
  endsAt: string;
  amount: number;
  status: ReservationStatus;
  paymentMethod: PaymentMethod;
  receiptId?: string;
  qrCodeId?: string;
  createdAt: string;
};

export type Receipt = {
  id: string;
  reservationId: string;
  receiptNumber: string;
  issuedAt: string;
  amount: number;
  paymentMethod: PaymentMethod;
  lines: Array<{ label: string; value: string }>;
};

export type NotificationType = "confirmed" | "cancelled" | "reminder" | "promotion";

export type Notification = {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  createdAt: string;
  readAt?: string;
};

export type RepositoryResult<T> = {
  data: T;
  error?: string;
};

export interface UserRepository {
  findByEmail(email: string): Promise<User | null>;
  findById(id: string): Promise<User | null>;
  list(): Promise<User[]>;
  create(user: Omit<User, "id" | "createdAt">): Promise<User>;
}

export interface ReservationRepository {
  list(): Promise<Reservation[]>;
  listByUserId(userId: string): Promise<Reservation[]>;
  findById(id: string): Promise<Reservation | null>;
  create(reservation: Omit<Reservation, "id" | "createdAt">): Promise<Reservation>;
  update(id: string, patch: Partial<Reservation>): Promise<Reservation | null>;
}

export interface ReceiptRepository {
  findByReservationId(reservationId: string): Promise<Receipt | null>;
  findById(id: string): Promise<Receipt | null>;
  create(receipt: Omit<Receipt, "id" | "issuedAt">): Promise<Receipt>;
}

export interface NotificationRepository {
  listByUserId(userId: string): Promise<Notification[]>;
  create(notification: Omit<Notification, "id" | "createdAt">): Promise<Notification>;
}
