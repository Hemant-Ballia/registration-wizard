import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function StepTwo({ register, errors, onNext, onBack, watch }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const passwordValue = watch("password") || "";
  const confirmValue = watch("confirmPassword") || "";

  const passwordRules = {
    length: passwordValue.length >= 8,
    uppercase: /[A-Z]/.test(passwordValue),
    lowercase: /[a-z]/.test(passwordValue),
    number: /\d/.test(passwordValue),
    special: /[^A-Za-z0-9]/.test(passwordValue),
  };

  const isStrongPassword =
    passwordRules.length &&
    passwordRules.uppercase &&
    passwordRules.lowercase &&
    passwordRules.number &&
    passwordRules.special;

  const isNextDisabled =
    !isStrongPassword ||
    passwordValue !== confirmValue ||
    !!errors.email ||
    !!errors.password ||
    !!errors.confirmPassword;

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-[15px] font-bold uppercase text-[#2C3E50]">
          Account Details
        </h2>
        <p className="text-[13px] text-[#666]">Create your account</p>
      </div>

      <div>
        <input
          type="email"
          placeholder="Email"
          aria-label="Email"
          {...register("email")}
          className={`w-full rounded border p-[15px] text-[13px] outline-none transition-all duration-200 ${
            errors.email ? "border-red-500 focus:ring-red-500" : "border-[#ccc]"
          }`}
        />
        {errors.email && (
          <p className="mt-1 text-[11px] text-red-500 animate-pulse">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          aria-label="Password"
          {...register("password")}
          className={`w-full rounded border p-[15px] pr-10 text-[13px] outline-none transition-all duration-200 ${
            errors.password
              ? "border-red-500 focus:ring-red-500"
              : isStrongPassword
              ? "border-green-500 focus:ring-green-500"
              : "border-[#ccc]"
          }`}
        />
        <button
          type="button"
          aria-label={showPassword ? "Hide password" : "Show password"}
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute right-3 top-4"
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
        {errors.password ? (
          <p className="mt-1 text-[11px] text-red-500 animate-pulse">
            {errors.password.message}
          </p>
        ) : (
          passwordValue &&
          !isStrongPassword && (
            <p className="mt-1 text-[11px] text-red-500 animate-pulse">
              Password must contain at least 8 characters, one uppercase,
              one lowercase, one number and one special character.
            </p>
          )
        )}
      </div>

      <div className="relative">
        <input
          type={showConfirm ? "text" : "password"}
          placeholder="Confirm Password"
          aria-label="Confirm Password"
          {...register("confirmPassword")}
          className={`w-full rounded border p-[15px] pr-10 text-[13px] outline-none transition-all duration-200 ${
            errors.confirmPassword ||
            (confirmValue && confirmValue !== passwordValue)
              ? "border-red-500 focus:ring-red-500"
              : "border-[#ccc]"
          }`}
        />
        <button
          type="button"
          aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
          onClick={() => setShowConfirm((prev) => !prev)}
          className="absolute right-3 top-4"
        >
          {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
        {errors.confirmPassword ? (
          <p className="mt-1 text-[11px] text-red-500 animate-pulse">
            {errors.confirmPassword.message}
          </p>
        ) : (
          confirmValue &&
          confirmValue !== passwordValue && (
            <p className="mt-1 text-[11px] text-red-500 animate-pulse">
              Passwords do not match.
            </p>
          )
        )}
      </div>

      <div className="mt-5 flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="w-[100px] rounded bg-gray-400 py-2 text-white hover:bg-gray-500 transition-all duration-200"
        >
          Back
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={isNextDisabled}
          className={`w-[100px] rounded py-2 text-white transition-all duration-200 ${
            isNextDisabled
              ? "cursor-not-allowed bg-gray-400"
              : "bg-[#27AE60] hover:shadow-[0_0_0_2px_white,0_0_0_3px_#27AE60]"
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
}
