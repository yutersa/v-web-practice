export function Container({ children, className = '' }) {
  const containerClasses = `max-w-[1512px] mx-auto px-4 md:px-6 ${className}`;

  return <div className={containerClasses}>{children}</div>;
}