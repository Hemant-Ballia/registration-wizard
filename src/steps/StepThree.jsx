import React from "react";

export default function StepThree({ formValues, onBack }) {
  return (
    <div>
      <h2 className="mb-2 text-[15px] font-bold uppercase text-[#2C3E50]">
        Review & Submit
      </h2>

      <p className="mb-5 text-[13px] text-[#666]">
        Review your details before submitting
      </p>

      <div className="mb-5 rounded border border-[#ccc] p-4 text-left text-[13px] text-[#2C3E50] transition-all duration-200">
        <p className="mb-2">
          <strong>First Name:</strong> {formValues.firstName}
        </p>
        <p className="mb-2">
          <strong>Last Name:</strong> {formValues.lastName}
        </p>
        <p className="mb-2">
          <strong>Date of Birth:</strong> {formValues.dob}
        </p>
        <p>
          <strong>Email:</strong> {formValues.email}
        </p>
      </div>

      <div className="mt-4 flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="w-[100px] rounded bg-gray-400 py-[10px] text-[14px] font-bold text-white hover:bg-gray-500 transition-all duration-200"
        >
          Back
        </button>
        <button
          type="submit"
          className="w-[100px] rounded bg-[#27AE60] py-[10px] text-[14px] font-bold text-white hover:shadow-[0_0_0_2px_white,0_0_0_3px_#27AE60] transition-all duration-200"
        >
          Submit
        </button>
      </div>
    </div>
  );
}
