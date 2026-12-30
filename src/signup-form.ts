// Sends the guide signup to Brevo (VITE_SIGNUP_ENDPOINT) without leaving the page.
// Brevo then emails the double opt-in link.
export function initializeSignupForm() {
  const form = document.querySelector<HTMLFormElement>('#guide-form')
  const note = document.querySelector('#guide-note')
  const button = form?.querySelector<HTMLButtonElement>('button[type="submit"]')
  if (!form || !note || !button) return

  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    button.disabled = true
    note.textContent = 'Sending your request.'

    try {
      const response = await fetch(`${form.action}?isAjax=1`, {
        method: 'POST',
        body: new FormData(form),
      })
      const result = await response.json()
      if (response.ok && result.success) {
        form.reset()
        note.textContent = 'Please check your inbox and confirm your email address to receive the guide.'
      } else {
        note.textContent = 'Your request could not be saved. Please check the address and try again.'
      }
    } catch {
      // The request could not be read here: let the browser post the form to Brevo directly.
      form.submit()
    } finally {
      button.disabled = false
    }
  })
}
