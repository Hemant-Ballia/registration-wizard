import React from "react";

export default function StepOne({ register, errors, isNextDisabled, onNext }) {
  const today = new Date().toISOString().split("T")[0];

  return (
    <div>
      <h2 className="mb-2 text-[15px] font-bold uppercase text-[#2C3E50]">
        Personal Details
      </h2>

      <p className="mb-5 text-[13px] text-[#666]">
        Please enter your personal information below
      </p>

      <div className="mb-3">
        <input
          type="text"
          placeholder="First Name"
          aria-label="First Name"
          {...register("firstName")}
          className={`w-full rounded border p-[15px] text-[13px] outline-none transition-all duration-200 ${
            errors.firstName ? "border-red-500 focus:ring-red-500" : "border-[#ccc]"
          }`}
        />
        {errors.firstName && (
          <p className="mt-1 text-[11px] text-red-500 animate-pulse">
            {errors.firstName.message}
          </p>
        )}
      </div>

      <div className="mb-3">
        <input
          type="text"
          placeholder="Last Name"
          aria-label="Last Name"
          {...register("lastName")}
          className={`w-full rounded border p-[15px] text-[13px] outline-none transition-all duration-200 ${
            errors.lastName ? "border-red-500 focus:ring-red-500" : "border-[#ccc]"
          }`}
        />
        {errors.lastName && (
          <p className="mt-1 text-[11px] text-red-500 animate-pulse">
            {errors.lastName.message}
          </p>
        )}
      </div>

      <div className="mb-3">
        <input
          type="date"
          max={today}
          aria-label="Date of Birth"
          {...register("dob")}
          className={`w-full rounded border p-[15px] text-[13px] outline-none transition-all duration-200 ${
            errors.dob ? "border-red-500 focus:ring-red-500" : "border-[#ccc]"
          }`}
        />
        {errors.dob && (
          <p className="mt-1 text-[11px] text-red-500 animate-pulse">
            {errors.dob.message}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={onNext}
        disabled={isNextDisabled}
        className={`mt-3 w-[100px] rounded py-[10px] text-[14px] font-bold text-white transition-all duration-200 ${
          isNextDisabled
            ? "cursor-not-allowed bg-gray-400"
            : "bg-[#27AE60] hover:shadow-[0_0_0_2px_white,0_0_0_3px_#27AE60]"
        }`}
      >
        Next
      </button>
    </div>
  );
}
