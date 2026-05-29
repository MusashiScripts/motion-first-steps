export function ScrollableContainer({ children, className }) {
  return (
    <div className={`py-200 w-full flex flex-col items-center gap-20 ${className}`}>
      {children}
    </div>
  )
}