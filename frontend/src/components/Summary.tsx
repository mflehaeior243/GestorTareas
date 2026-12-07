interface SummaryProps {
  total: number
  pending: number
  completed: number
}

export function Summary({ total, pending, completed }: SummaryProps) {
  return (
    <section className="summary" aria-label="Resumen de tareas">
      <div className="summary-card">
        <span className="summary-value">{total}</span>
        <span className="summary-label">Total de tareas</span>
      </div>
      <div className="summary-card pending">
        <span className="summary-value">{pending}</span>
        <span className="summary-label">Pendientes</span>
      </div>
      <div className="summary-card completed">
        <span className="summary-value">{completed}</span>
        <span className="summary-label">Completadas</span>
      </div>
    </section>
  )
}
