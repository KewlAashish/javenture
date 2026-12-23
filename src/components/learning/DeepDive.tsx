import type { ReactNode } from "react"

interface DeepDiveProps {
  title: string
  children: ReactNode
}

function DeepDive({
  title,
  children
}: DeepDiveProps) {
  return (
    <details className="deep-dive">
      <summary>
        {title}
      </summary>

      <div className="deep-dive-content">
        {children}
      </div>
    </details>
  )
}

export default DeepDive