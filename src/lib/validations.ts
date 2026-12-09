import { z } from "zod";
import { IR_MOBILE_REGEX, normalizePhone, toEn } from "./utils";

const identifier = z
  .string()
  .trim()
  .min(3, "ایمیل یا شماره همراه را وارد کنید")
  .transform((v) => toEn(v));

export const registerSchema = z
  .object({
    firstName: z.string().trim().min(2, "نام باید حداقل ۲ حرف باشد").max(60),
    lastName: z.string().trim().min(2, "نام خانوادگی باید حداقل ۲ حرف باشد").max(60),
    email: z
      .string()
      .trim()
      .email("ایمیل وارد شده معتبر نیست")
      .optional()
      .or(z.literal("")),
    phone: z
      .string()
      .trim()
      .transform((v) => (v ? normalizePhone(v) : ""))
      .refine((v) => v === "" || IR_MOBILE_REGEX.test(v), "شماره همراه باید مانند ۰۹۱۲۰۰۰۰۰۰۰ باشد")
      .optional()
      .or(z.literal("")),
    password: z
      .string()
      .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد")
      .max(72, "رمز عبور بیش از حد طولانی است")
      .regex(/[A-Za-z]/, "رمز عبور باید شامل حرف انگلیسی باشد")
      .regex(/\d/, "رمز عبور باید شامل عدد باشد"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "رمز عبور و تکرار آن یکسان نیستند",
    path: ["confirmPassword"],
  })
  .refine((d) => Boolean(d.email) || Boolean(d.phone), {
    message: "ایمیل یا شماره همراه الزامی است",
    path: ["email"],
  });

export const loginSchema = z.object({
  identifier,
  password: z.string().min(1, "رمز عبور را وارد کنید"),
  remember: z.boolean().optional(),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "نام را وارد کنید").max(80),
  phone: z
    .string()
    .trim()
    .transform((v) => normalizePhone(v))
    .refine((v) => v.length >= 8, "شماره تماس معتبر نیست"),
  email: z.string().trim().email("ایمیل معتبر نیست").optional().or(z.literal("")),
  subject: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(10, "متن پیام حداقل ۱۰ حرف باشد").max(3000),
});

export const cartItemSchema = z.object({
  productId: z.string().min(1),
  quantity: z.coerce.number().int().min(1).max(99).default(1),
});

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(3, "نام و نام خانوادگی را وارد کنید").max(120),
  phone: z
    .string()
    .trim()
    .transform((v) => normalizePhone(v))
    .refine((v) => IR_MOBILE_REGEX.test(v), "شماره همراه باید مانند ۰۹۱۲۰۰۰۰۰۰۰ باشد"),
  email: z.string().trim().email("ایمیل معتبر نیست").optional().or(z.literal("")),
  province: z.string().trim().min(2, "استان را انتخاب کنید"),
  city: z.string().trim().min(2, "شهر را وارد کنید"),
  postalCode: z
    .string()
    .trim()
    .transform((v) => toEn(v))
    .refine((v) => v === "" || /^\d{10}$/.test(v), "کد پستی باید ۱۰ رقم باشد")
    .optional()
    .or(z.literal("")),
  address: z.string().trim().min(10, "نشانی کامل را وارد کنید").max(500),
  note: z.string().trim().max(600).optional().or(z.literal("")),
  payment: z.enum(["ONLINE", "TRANSFER", "CASH_ON_DELIVERY"]).default("TRANSFER"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;

export const profileSchema = z.object({
  firstName: z.string().trim().min(2, "نام باید حداقل ۲ حرف باشد").max(60),
  lastName: z.string().trim().min(2, "نام خانوادگی باید حداقل ۲ حرف باشد").max(60),
  email: z.string().trim().email("ایمیل معتبر نیست").optional().or(z.literal("")),
  phone: z
    .string()
    .trim()
    .transform((v) => (v ? normalizePhone(v) : ""))
    .refine((v) => v === "" || IR_MOBILE_REGEX.test(v), "شماره همراه باید مانند ۰۹۱۲۰۰۰۰۰۰۰ باشد")
    .optional()
    .or(z.literal("")),
});

export const passwordChangeSchema = z
  .object({
    currentPassword: z.string().min(1, "رمز عبور فعلی را وارد کنید"),
    password: z
      .string()
      .min(8, "رمز عبور جدید باید حداقل ۸ کاراکتر باشد")
      .max(72)
      .regex(/[A-Za-z]/, "رمز عبور باید شامل حرف انگلیسی باشد")
      .regex(/\d/, "رمز عبور باید شامل عدد باشد"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "رمز عبور جدید و تکرار آن یکسان نیستند",
    path: ["confirmPassword"],
  });

