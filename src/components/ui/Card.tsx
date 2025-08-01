export default function Card(
  {
    children,
    className,
    ...props
  }: React.PropsWithChildren<React.HTMLAttributes<HTMLDivElement>>
) {
  return (
    <div
      {...props}
      className={`rounded-xl2 bg-surface shadow-card ${className ?? ''}`}
    >
      {children}
    </div>
  );
}
