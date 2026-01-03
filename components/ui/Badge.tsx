import { ReactNode } from "react";

interface BadgeProps {
  variant?: "status" | "category" | "date";
  children: ReactNode;
  icon?: string;
  className?: string;
}

export default function Badge({
  variant = "status",
  children,
  icon,
  className = "",
}: BadgeProps) {
  const variantStyles = {
    status:
      "bg-secondary text-primary px-3 py-1 rounded text-xs font-bold uppercase shadow-sm tracking-widest",
    category: "text-primary dark:text-green-400 font-medium text-sm",
    date: "inline-flex items-center text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded",
  };

  return (
    <span className={`${variantStyles[variant]} ${className}`}>
      {icon && <span className="material-icons text-[12px] mr-1">{icon}</span>}
      {children}
    </span>
  );
}
