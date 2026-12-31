// Sends the guide signup to Brevo (VITE_SIGNUP_ENDPOINT) without leaving the page.
// Brevo then emails the double opt-in link.
export function initializeSignupForm() {
  const form = document.querySelector<HTMLFormElement>('#guide-form')
  const note = document.querySelector('#guide-note')
  const button = form?.querySelector<HTMLButtonElement>('button[type="submit"]')
  const email = form?.querySelector<HTMLInputElement>('input[type="email"]')
  const success = document.querySelector<HTMLElement>('#guide-success')
  const successEmail = document.querySelector('#guide-success-email')
  const again = document.querySelector('#guide-again')
  if (!form || !note || !button || !email || !success || !successEmail || !again) return

  const buttonLabel = button.textContent

  // "Use a different address" brings the empty form back.
  again.addEventListener('click', () => {
    success.hidden = true
    form.hidden = false
    email.focus()
  })

  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    button.disabled = true
    button.textContent = 'Sending'
    note.textContent = ''

    try {
      const response = await fetch(`${form.action}?isAjax=1`, {
        method: 'POST',
        body: new FormData(form),
      })
      const result = await response.json()
      if (response.ok && result.success) {
        successEmail.textContent = email.value
        form.reset()
        form.hidden = true
        success.hidden = false
        success.focus()
      } else {
        note.textContent = 'Your request could not be saved. Please check the address and try again.'
      }
    } catch {
      // The request could not be read here: let the browser post the form to Brevo directly.
      form.submit()
    } finally {
      button.disabled = false
      button.textContent = buttonLabel
    }
  })
}
