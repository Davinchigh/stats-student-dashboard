// Warning shown when this browser cannot save planner changes.

/** Tells the student that changes cannot be saved, and that a backup is the way to keep them. */
export function SaveErrorBanner() {
  return (
    <p className="alert banner" role="alert">
      Your changes can't be saved in this browser (storage is full or blocked). Export a backup to keep them.
    </p>
  )
}
