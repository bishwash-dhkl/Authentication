export const getPasswordStrength = (password: string): { level: number; label: string; color: string } => {
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;

  if (score <= 2) return { level: 1, label: "Weak", color: "bg-strength-weak" };
  if (score <= 3) return { level: 2, label: "Medium", color: "bg-strength-medium" };
  if (score <= 4) return { level: 3, label: "Strong", color: "bg-strength-strong" };
  return { level: 4, label: "Very Strong", color: "bg-strength-very-strong" };
};

export const validatePassword = (password: string): string[] => {
  const errors: string[] = [];
  if (password.length < 8) errors.push("At least 8 characters");
  if (!/[a-z]/.test(password)) errors.push("A lowercase letter");
  if (!/[A-Z]/.test(password)) errors.push("An uppercase letter");
  if (!/[0-9]/.test(password)) errors.push("A number");
  if (!/[^a-zA-Z0-9]/.test(password)) errors.push("A special character");
  return errors;
};
