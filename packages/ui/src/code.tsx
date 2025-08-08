interface CodeProps {
  children: React.ReactNode;
  className?: string;
}

export function Code({ children, className }: CodeProps) {
  return (
    <code
      className={`relative rounded bg-gray-100 px-[0.3rem] py-[0.2rem] font-mono text-sm ${className}`}
    >
      {children}
    </code>
  );
}