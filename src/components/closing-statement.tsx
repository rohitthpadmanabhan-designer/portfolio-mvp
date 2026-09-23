export function ClosingStatement({ className = "closing-statement" }: { className?: string }) {
  return (
    <p className={className}>
      <span className="closing-keep">
        Understand deeply. <strong>Design</strong>
      </span>{" "}
      only what matters.
    </p>
  )
}
