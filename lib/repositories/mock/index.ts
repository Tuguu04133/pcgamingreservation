import type {
  Notification,
  NotificationRepository,
  Receipt,
  ReceiptRepository,
  Reservation,
  ReservationRepository,
  User,
  UserRepository,
} from "@/lib/repositories/types";

const now = () => new Date().toISOString();
const createId = (prefix: string) => `${prefix}_${Math.random().toString(36).slice(2, 10)}`;

const users: User[] = [
  {
    id: "usr_admin",
    fullName: "Системийн админ",
    email: "admin@pcarena.mn",
    phone: "+976 9000 0001",
    role: "admin",
    passwordHash: "mock_hash_admin",
    createdAt: now(),
  },
  {
    id: "usr_reception",
    fullName: "Хүлээн авах ажилтан",
    email: "reception@pcarena.mn",
    phone: "+976 9000 0002",
    role: "receptionist",
    passwordHash: "mock_hash_reception",
    createdAt: now(),
  },
  {
    id: "usr_customer",
    fullName: "Туршилтын тоглогч",
    email: "player@pcarena.mn",
    phone: "+976 9000 0003",
    role: "customer",
    passwordHash: "mock_hash_customer",
    createdAt: now(),
  },
];

const reservations: Reservation[] = [
  {
    id: "res_demo_1",
    userId: "usr_customer",
    customerName: "Demo Player",
    phone: "+976 9000 0003",
    email: "player@pcarena.mn",
    branch: "Төв арена",
    seatIds: ["A-01", "A-02"],
    packageName: "2 цагийн тоглолт",
    startsAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
    endsAt: new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString(),
    amount: 24000,
    status: "confirmed",
    paymentMethod: "qpay",
    receiptId: "rcp_demo_1",
    qrCodeId: "qr_demo_1",
    createdAt: now(),
  },
];

const receipts: Receipt[] = [
  {
    id: "rcp_demo_1",
    reservationId: "res_demo_1",
    receiptNumber: "RC-20260704-0001",
    issuedAt: now(),
    amount: 24000,
    paymentMethod: "qpay",
    lines: [
      { label: "Захиалга", value: "Туршилтын тоглогч" },
      { label: "Салбар", value: "Төв арена" },
      { label: "Суудал", value: "A-01, A-02" },
    ],
  },
];

const notifications: Notification[] = [
  {
    id: "ntf_1",
    userId: "usr_customer",
    type: "confirmed",
    title: "Захиалга батлагдлаа",
    message: "Таны PC захиалга батлагдаж, check-in хийхэд бэлэн боллоо.",
    createdAt: now(),
  },
  {
    id: "ntf_2",
    userId: "usr_customer",
    type: "reminder",
    title: "Сануулга",
    message: "Таны захиалга 60 минутын дараа эхэлнэ.",
    createdAt: now(),
  },
];

export const mockUserRepository: UserRepository = {
  async findByEmail(email) {
    return users.find((user) => user.email.toLowerCase() === email.toLowerCase()) ?? null;
  },
  async findById(id) {
    return users.find((user) => user.id === id) ?? null;
  },
  async list() {
    return [...users];
  },
  async create(user) {
    const nextUser: User = { ...user, id: createId("usr"), createdAt: now() };
    users.push(nextUser);
    return nextUser;
  },
};

export const mockReservationRepository: ReservationRepository = {
  async list() {
    return [...reservations];
  },
  async listByUserId(userId) {
    return reservations.filter((reservation) => reservation.userId === userId);
  },
  async findById(id) {
    return reservations.find((reservation) => reservation.id === id) ?? null;
  },
  async create(reservation) {
    const nextReservation: Reservation = { ...reservation, id: createId("res"), createdAt: now() };
    reservations.push(nextReservation);
    return nextReservation;
  },
  async update(id, patch) {
    const current = reservations.find((reservation) => reservation.id === id);
    if (!current) {
      return null;
    }
    Object.assign(current, patch);
    return current;
  },
};

export const mockReceiptRepository: ReceiptRepository = {
  async findByReservationId(reservationId) {
    return receipts.find((receipt) => receipt.reservationId === reservationId) ?? null;
  },
  async findById(id) {
    return receipts.find((receipt) => receipt.id === id) ?? null;
  },
  async create(receipt) {
    const nextReceipt: Receipt = { ...receipt, id: createId("rcp"), issuedAt: now() };
    receipts.push(nextReceipt);
    return nextReceipt;
  },
};

export const mockNotificationRepository: NotificationRepository = {
  async listByUserId(userId) {
    return notifications.filter((notification) => notification.userId === userId);
  },
  async create(notification) {
    const nextNotification: Notification = { ...notification, id: createId("ntf"), createdAt: now() };
    notifications.push(nextNotification);
    return nextNotification;
  },
};
