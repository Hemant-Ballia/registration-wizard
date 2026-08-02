export function getPasswordStrength(password) {
  let score = 0;

  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) return { label: "Very Weak", color: "bg-red-600", width: "20%" };
  if (score === 2) return { label: "Weak", color: "bg-red-500", width: "40%" };
  if (score === 3) return { label: "Medium", color: "bg-yellow-500", width: "60%" };
  if (score === 4) return { label: "Strong", color: "bg-green-500", width: "80%" };
  return { label: "Very Strong", color: "bg-green-700", width: "100%" };
}
