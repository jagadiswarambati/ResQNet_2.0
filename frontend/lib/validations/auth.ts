import { z } from "zod";

const emailSchema = z
  .string()
  .trim()
  .min(1, "Email address is required")
  .email("Enter a valid email address");

const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[A-Z]/, "Password must contain an uppercase letter")
  .regex(/[a-z]/, "Password must contain a lowercase letter")
  .regex(/[0-9]/, "Password must contain a number");

// Login
export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password is required"),
});

// Forgot Password
export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

// Citizen Registration
export const citizenRegisterSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Full name must be at least 2 characters"),

    email: emailSchema,

    phone: z
      .string()
      .trim()
      .min(10, "Enter a valid phone number")
      .max(15, "Enter a valid phone number")
      .regex(/^\+?[0-9\s-]+$/, "Enter a valid phone number"),

    password: passwordSchema,

    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

// Volunteer Registration
export const volunteerRegisterSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Full name must be at least 2 characters"),

    email: emailSchema,

    phone: z
      .string()
      .trim()
      .min(10, "Enter a valid phone number")
      .max(15, "Enter a valid phone number")
      .regex(/^\+?[0-9\s-]+$/, "Enter a valid phone number"),

    skill: z.string().min(1, "Select your primary skill"),

    availability: z.string().min(1, "Select your availability"),

    password: passwordSchema,

    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

// TypeScript Types
export type LoginFormData = z.infer<typeof loginSchema>;

export type ForgotPasswordFormData = z.infer<
  typeof forgotPasswordSchema
>;

export type CitizenRegisterFormData = z.infer<
  typeof citizenRegisterSchema
>;

export type VolunteerRegisterFormData = z.infer<
  typeof volunteerRegisterSchema
>;