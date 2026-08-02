import { z } from "zod";

const nameRegex = /^[A-Za-z\s]+$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/;

export const registrationSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .min(1, "Please enter your first name")
      .regex(nameRegex, "First name can only contain letters"),

    lastName: z
      .string()
      .trim()
      .min(1, "Please enter your last name")
      .regex(nameRegex, "Last name can only contain letters"),

    dob: z
      .string()
      .min(1, "Please enter your date of birth")
      .refine((value) => {
        const selectedDate = new Date(value);
        if (Number.isNaN(selectedDate.getTime())) return false;
        const today = new Date();
        today.setHours(23, 59, 59, 999);
        if (selectedDate > today) return false;
        const age = (Date.now() - selectedDate.getTime()) / (365 * 24 * 60 * 60 * 1000);
        return age >= 18;
      }, {
        message: "You must be at least 18 years old and DOB cannot be in the future",
      }),

    email: z
      .string()
      .trim()
      .min(1, "Please enter your email address")
      .email("Enter a valid email address"),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(passwordRegex, "Password must include uppercase, lowercase, number and special character"),

    confirmPassword: z
      .string()
      .min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });
