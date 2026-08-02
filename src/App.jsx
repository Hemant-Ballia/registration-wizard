import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registrationSchema } from "./schemas/registrationSchema";

import StepOne from "./steps/StepOne";
import StepTwo from "./steps/StepTwo";
import StepThree from "./steps/StepThree";
import Success from "./Success";

function App() {
  const [step, setStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registrationSchema),
    mode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      dob: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const formValues = watch();

  const handleNextStepOne = async () => {
    const isValid = await trigger(["firstName", "lastName", "dob"]);

    if (isValid) {
      setStep(2);
    }
  };

  const handleNextStepTwo = async () => {
    const isValid = await trigger([
      "email",
      "password",
      "confirmPassword",
    ]);

    if (isValid) {
      setStep(3);
    }
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const onSubmit = (data) => {
    console.log("Final Registration Data:", data);
    setIsSuccess(true);
  };

  const isStepOneDisabled =
    !formValues.firstName ||
    !formValues.lastName ||
    !formValues.dob ||
    !!errors.firstName ||
    !!errors.lastName ||
    !!errors.dob;

  const isStepTwoDisabled =
    !formValues.email ||
    !formValues.password ||
    !formValues.confirmPassword ||
    !!errors.email ||
    !!errors.password ||
    !!errors.confirmPassword;

  if (isSuccess) {
    return (
      <Success
        onRestart={() => {
          reset();
          setStep(1);
          setIsSuccess(false);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f6b26b] to-[#c27ba0] font-['Montserrat',arial,verdana] px-4 flex justify-center">
      {/* Main Container */}
      <div className="w-full max-w-[480px] pt-16 pb-10">

        {/* Step Text */}
        <p className="mb-5 text-center text-base font-semibold text-white">
          Step {step} of 3
        </p>

        {/* Progress */}
        <div className="relative mb-10">
          <div className="absolute left-0 top-[10px] h-[2px] w-full bg-white"></div>

          <ul className="relative z-10 flex justify-between">
            {[1, 2, 3].map((num) => (
              <li
                key={num}
                className="flex w-1/3 flex-col items-center"
              >
                <div
                  className={`mb-2 flex h-6 w-6 items-center justify-center rounded text-[11px] font-semibold ${
                    step >= num
                      ? "bg-[#27AE60] text-white"
                      : "bg-white text-[#333]"
                  }`}
                >
                  {num}
                </div>

                <span className="text-center text-[10px] uppercase text-white">
                  {num === 1
                    ? "Personal Info"
                    : num === 2
                    ? "Account"
                    : "Review"}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="w-full rounded bg-white px-8 py-8 shadow-[0_0_15px_1px_rgba(0,0,0,0.35)]">
            {step === 1 && (
              <StepOne
                register={register}
                errors={errors}
                onNext={handleNextStepOne}
                isNextDisabled={isStepOneDisabled}
              />
            )}

            {step === 2 && (
              <StepTwo
                register={register}
                errors={errors}
                onNext={handleNextStepTwo}
                onBack={handleBack}
                watch={watch}
                isNextDisabled={isStepTwoDisabled}
              />
            )}

            {step === 3 && (
              <StepThree
                formValues={formValues}
                onBack={handleBack}
              />
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;