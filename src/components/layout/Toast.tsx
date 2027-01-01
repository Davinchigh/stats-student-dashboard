// Short status line announced to screen readers after an action.

/** Shows a short confirmation. The live region stays in the page so updates are announced. */
export function Toast({ message }: { message: string }) {
  return (
    <p className="toast" role="status" aria-live="polite">
      {message}
    </p>
  )
}
