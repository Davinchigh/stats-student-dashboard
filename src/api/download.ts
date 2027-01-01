// Starts a browser download for a calendar file or a JSON backup.

/**
 * Offers a file for download, then releases the temporary URL.
 * Used for the calendar export and for backups, so both follow the same click path.
 */
export function downloadFile(filename: string, blob: Blob): void {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
