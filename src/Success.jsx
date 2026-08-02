import { CircleCheckBig } from "lucide-react";

export default function Success({ onRestart }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded bg-white p-8 text-center shadow">
        <div className="mb-5 flex justify-center">
          <CircleCheckBig
            size={60}
            className="text-green-600"
          />
        </div>

        <h1 className="mb-2 text-2xl font-bold text-[#2C3E50]">
          Registration Successful
        </h1>

        <p className="mb-6 text-sm text-gray-600">
          Your registration has been completed successfully.
        </p>

        <button
          type="button"
          onClick={onRestart}
          className="rounded bg-[#27AE60] px-5 py-3 text-white hover:bg-[#219150]"
        >
          Register Another User
        </button>
      </div>
    </div>
  );
}