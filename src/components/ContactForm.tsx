import { useRef, useState, type FormEvent } from 'react'
import { CircleAlert, CircleCheck, LoaderCircle, Send } from 'lucide-react'
import { cn } from '../lib/utils'

type Status = 'idle' | 'pending' | 'error' | 'success'
type FieldName = 'name' | 'email' | 'subject' | 'message'
type Errors = Partial<Record<FieldName, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const fields: {
  name: FieldName
  label: string
  type?: string
  autoComplete?: string
  placeholder: string
  maxLength: number
  multiline?: boolean
}[] = [
  { name: 'name', label: 'Name', autoComplete: 'name', placeholder: 'Your full name', maxLength: 100 },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', placeholder: 'you@company.com', maxLength: 254 },
  { name: 'subject', label: 'Subject', placeholder: 'Freelance project, job opportunity…', maxLength: 150 },
  { name: 'message', label: 'Message', placeholder: 'Tell me a little about what you’re building.', maxLength: 5000, multiline: true },
]

export function validateContact(values: Record<FieldName, string>): Errors {
  const errors: Errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!values.email.trim()) errors.email = 'Please enter your email address.'
  else if (!EMAIL.test(values.email.trim())) errors.email = 'Please enter a valid email address, like you@company.com.'
  if (values.subject.trim().length < 3) errors.subject = 'Please add a short subject.'
  if (values.message.trim().length < 10) errors.message = 'Please write a message of at least 10 characters.'
  return errors
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Errors>({})
  const submitting = useRef(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current || status === 'success') return
    const form = event.currentTarget
    const data = new FormData(form)
    const values = Object.fromEntries(
      fields.map((field) => [field.name, String(data.get(field.name) ?? '')]),
    ) as Record<FieldName, string>

    const found = validateContact(values)
    setErrors(found)
    const firstInvalid = fields.find((field) => found[field.name])
    if (firstInvalid) {
      setStatus('idle')
      form.querySelector<HTMLElement>(`[name="${firstInvalid.name}"]`)?.focus()
      return
    }

    const body = new URLSearchParams()
    data.forEach((value, key) => body.append(key, typeof value === 'string' ? value.trim() : ''))
    submitting.current = true
    setStatus('pending')
    try {
      const response = await fetch('/contact.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok || /\bdata-netlify\s*=/i.test(await response.text()))
        throw new Error('Message was not accepted')
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      submitting.current = false
    }
  }

  function clearError(name: FieldName) {
    if (status === 'error') setStatus('idle')
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }))
  }

  if (status === 'success') {
    return (
      <div className="flex min-h-[28rem] flex-col items-center justify-center px-4 py-10 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full border border-emerald/50 bg-emerald/10 text-emerald-soft">
          <CircleCheck aria-hidden="true" size={30} />
        </span>
        <h3 className="mt-6 text-3xl font-semibold">Message received</h3>
        <p role="status" className="mt-3 max-w-sm text-muted">
          Thanks for reaching out — I read every message and usually reply within two working days.
        </p>
        <button
          type="button"
          className="btn btn-ghost mt-8"
          onClick={() => {
            setStatus('idle')
            setErrors({})
          }}
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form
      name="contact"
      method="POST"
      action="/contact.html"
      data-netlify="true"
      netlify-honeypot="bot-field"
      noValidate
      aria-busy={status === 'pending'}
      onSubmit={submit}
    >
      <input type="hidden" name="form-name" value="contact" />
      <p hidden>
        <label>
          Leave this empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <fieldset disabled={status === 'pending'} className="min-w-0 space-y-5">
        <legend className="sr-only">Your message</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          {fields.slice(0, 2).map((field) => (
            <Field key={field.name} field={field} error={errors[field.name]} onInput={() => clearError(field.name)} />
          ))}
        </div>
        {fields.slice(2).map((field) => (
          <Field key={field.name} field={field} error={errors[field.name]} onInput={() => clearError(field.name)} />
        ))}

        {status === 'error' && (
          <p role="alert" className="flex gap-3 rounded-xl border border-[#f87171]/40 bg-[#f87171]/10 p-4 text-sm text-danger">
            <CircleAlert aria-hidden="true" size={18} className="mt-0.5 shrink-0" />
            <span>
              Your message couldn’t be sent. Your details are still here — please try again, or email me directly.
            </span>
          </p>
        )}

        <div className="flex flex-col-reverse gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">All fields are required.</p>
          <button type="submit" className="btn btn-primary sm:min-w-44">
            {status === 'pending' ? (
              <LoaderCircle aria-hidden="true" size={17} className="animate-spin" />
            ) : (
              <Send aria-hidden="true" size={16} />
            )}
            {status === 'pending' ? 'Sending…' : 'Send message'}
          </button>
        </div>
      </fieldset>
      <p role="status" className="sr-only">
        {status === 'pending' ? 'Sending your message…' : ''}
      </p>
    </form>
  )
}

function Field({
  field,
  error,
  onInput,
}: {
  field: (typeof fields)[number]
  error?: string
  onInput: () => void
}) {
  const id = `contact-${field.name}`
  const errorId = `${id}-error`
  const shared = {
    id,
    name: field.name,
    required: true,
    maxLength: field.maxLength,
    placeholder: field.placeholder,
    autoComplete: field.autoComplete,
    onInput,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
    className: cn('field', field.multiline && 'min-h-40 resize-y'),
  }
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-fg">
        {field.label}
      </label>
      {field.multiline ? <textarea rows={6} {...shared} /> : <input type={field.type ?? 'text'} {...shared} />}
      {error && (
        <p id={errorId} className="mt-2 flex items-center gap-1.5 text-sm text-danger">
          <CircleAlert aria-hidden="true" size={14} />
          {error}
        </p>
      )}
    </div>
  )
}
