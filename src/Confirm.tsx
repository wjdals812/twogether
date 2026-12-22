import { useState } from 'react'

// app-styled replacement for window.confirm: `ask` opens the dialog, `dialog` is rendered once by the caller
export function useConfirm() {
  const [pending, setPending] = useState<{ title: string; label: string; yes: () => void; detail?: string } | null>(null)
  const ask = (title: string, label: string, yes: () => void, detail?: string) => setPending({ title, label, yes, detail })
  const dialog = pending && (
    <div className="modal center" onClick={() => setPending(null)}>
      <div className="panel modal-box dialog" role="alertdialog" aria-label={pending.title} onClick={(e) => e.stopPropagation()}>
        <h2>{pending.title}</h2>
        {pending.detail && <p>{pending.detail}</p>}
        <div className="dialog-actions">
          <button type="button" className="btn btn-ghost" autoFocus onClick={() => setPending(null)}>
            취소
          </button>
          <button
            type="button"
            className="btn btn-ghost danger"
            onClick={() => {
              pending.yes()
              setPending(null)
            }}
          >
            {pending.label}
          </button>
        </div>
      </div>
    </div>
  )
  return { ask, dialog }
}
