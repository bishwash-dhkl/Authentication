import { getPasswordStrength } from "@/lib/password";

interface PasswordStrengthIndicatorProps {
  password: string;
}

const PasswordStrengthIndicator = ({ password }: PasswordStrengthIndicatorProps) => {
  if (!password) return null;
  const strength = getPasswordStrength(password);
  const indicators = [
    { active: strength.level >= 1 },
    { active: strength.level >= 2 },
    { active: strength.level >= 3 },
    { active: strength.level >= 4 },
  ];

  const dotColors = [
    "bg-red-500",
    "bg-yellow-500",
    "bg-blue-500",
    "bg-green-500",
  ];

  return (
    <div className="space-y-2">
      <div className="flex gap-1.5">
        {indicators.map((ind, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
              ind.active ? dotColors[Math.min(strength.level - 1, 3)] : "bg-muted"
            }`}
          />
        ))}
      </div>
      <div className="flex items-center gap-2">
        <span
          className={`inline-block h-2.5 w-2.5 rounded-full ${
            dotColors[Math.min(strength.level - 1, 3)]
          }`}
        />
        <span className="text-sm font-medium text-muted-foreground">
          {strength.label}
        </span>
      </div>
    </div>
  );
};

export default PasswordStrengthIndicator;
