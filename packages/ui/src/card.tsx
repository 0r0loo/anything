import { ReactNode } from "react";

interface CardProps {
  className?: string;
  title?: string;
  children: ReactNode;
}

export function Card({ className, title, children }: CardProps) {
  return (
    <div className={`rounded-lg border bg-white shadow-sm ${className}`}>
      {title && (
        <div className="border-b px-6 py-4">
          <h3 className="text-lg font-semibold">{title}</h3>
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  );
}