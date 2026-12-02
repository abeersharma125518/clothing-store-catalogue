import { z } from "zod";
import type { Size } from "./types";

export const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu & Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
] as const;

export const addressSchema = z.object({
  firstName: z.string().trim().min(2, "Enter your first name.").max(60),
  lastName: z.string().trim().min(1, "Enter your last name.").max(60),
  line1: z.string().trim().min(5, "Enter your street address.").max(160),
  line2: z.string().trim().max(160).optional().default(""),
  city: z.string().trim().min(2, "Enter your city.").max(80),
  state: z.string().trim().min(2, "Select your state.").max(80),
  pincode: z
    .string()
    .trim()
    .regex(/^[1-9][0-9]{5}$/, "Enter a valid 6-digit PIN code."),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9][0-9]{9}$/, "Enter a valid 10-digit Indian mobile number."),
});

export const checkoutItemSchema = z.object({
  productId: z.string().min(1),
  color: z.string().min(1),
  size: z.enum(["XS", "S", "M", "L", "XL", "XXL", "OS"]),
  qty: z.number().int().min(1).max(10),
});

export const checkoutSchema = z.object({
  email: z.string().trim().email("Enter a valid email address.").max(160),
  shippingMethod: z.enum(["standard", "express"]),
  paymentMethod: z.enum(["cod", "online"]),
  promoCode: z.string().trim().max(30).optional().default(""),
  notes: z.string().trim().max(500).optional().default(""),
  address: addressSchema,
  items: z.array(checkoutItemSchema).min(1, "Your cart is empty.").max(30),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type Address = z.infer<typeof addressSchema>;

export interface OrderLine {
  productId: string;
  slug: string;
  name: string;
  image: string;
  color: string;
  size: Size;
  qty: number;
  price: number;
}

export type OrderStatus = "Processing" | "Packed" | "Shipped" | "Delivered";

export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatus;
  email: string;
  items: OrderLine[];
  subtotal: number;
  discount: number;
  shipping: number;
  codFee: number;
  total: number;
  paymentMethod: "cod";
  shippingMethod: "standard" | "express";
  promoCode?: string;
  address: Address;
}

export interface CheckoutResponse {
  ok: true;
  order: Order;
}
