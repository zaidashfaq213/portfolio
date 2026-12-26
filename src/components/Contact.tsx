'use client'

import { AnimatePresence, m } from 'framer-motion'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import { profile } from '@/lib/data'
import { Magnetic, Reveal, SplitText3D } from './ui/motion'
import SocialLinks from './SocialLinks'

type Status = 'idle' | 'loading' | 'success' | 'error'
const empty = { name: '', email: '', subject: '', message: '' }

export default function Contact({ bare = false }: { bare?: boolean }) {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Failed to send message')
      setStatus('success')
      setForm(empty)
      setTimeout(() => setStatus('idle'), 6000)
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Something went wrong')
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section className={`relative overflow-hidden ${bare ? 'pb-28 md:pb-40' : 'py-28 md:py-40'}`}>
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[40rem] w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(79,70,255,0.08),transparent)] blur-2xl"
      />
      <div className="container">
        {!bare && (<>
        <Reveal>
          <span className="eyebrow">Contact</span>
        </Reveal>
        <h2 className="display mt-6 text-[clamp(3rem,10vw,9.5rem)]">
          <span className="block">
            <SplitText3D text="Let's build" stagger={0.03} />
          </span>
          <span className="block serif-accent text-accent">
            <SplitText3D text="something great." delay={0.2} stagger={0.03} />
          </span>
        </h2>
        </>)}

        <div className={`${bare ? '' : 'mt-16'} grid gap-12 lg:grid-cols-12 lg:gap-16`}>
          <Reveal className="lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-fg-muted">
              Have a product in mind or a system that needs to scale? Tell me about it — I reply within 24 hours.
            </p>

            <div className="mt-10 space-y-px overflow-hidden rounded-3xl border border-line">
              <button
                type="button"
                onClick={copyEmail}
                className="group flex w-full items-center justify-between bg-ink-900 px-6 py-5 text-left transition-colors hover:bg-ink-800"
              >
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-fg-faint">Email</span>
                  <span className="mt-1 block break-all text-base md:text-lg">{profile.email}</span>
                </span>
                <span className="ml-4 shrink-0 text-xs text-fg-muted group-hover:text-accent">
                  {copied ? 'Copied ✓' : 'Copy'}
                </span>
              </button>
              <div className="flex items-center justify-between border-t border-line bg-ink-900 px-6 py-5">
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-fg-faint">Availability</span>
                  <span className="mt-1 block">Open for freelance & remote roles</span>
                </span>
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
                </span>
              </div>
              <div className="border-t border-line bg-ink-900 px-6 py-5">
                <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-fg-faint">Scope</span>
                <span className="mt-1 block">Web apps, APIs, databases, dashboards</span>
              </div>
            </div>

            <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-faint">Find me on</p>
            <SocialLinks variant="list" className="mt-4" />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <form onSubmit={onSubmit} className="panel grid gap-4 p-6 md:p-10" noValidate={false}>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" name="name" value={form.name} onChange={onChange} placeholder="Jane Cooper" autoComplete="name" />
                <Field label="Email" name="email" type="email" value={form.email} onChange={onChange} placeholder="jane@company.com" autoComplete="email" />
              </div>
              <Field label="Subject" name="subject" value={form.subject} onChange={onChange} placeholder="New project inquiry" />
              <label className="grid gap-2">
                <span className="text-xs text-fg-muted">Message</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={onChange}
                  placeholder="Tell me about the product, timeline and goals…"
                  className="field resize-none"
                />
              </label>

              <AnimatePresence mode="wait">
                {status === 'success' && (
                  <m.p
                    key="ok"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                    className="rounded-2xl bg-accent-soft px-4 py-3 text-sm text-accent"
                  >
                    Message sent — I&apos;ll get back to you shortly.
                  </m.p>
                )}
                {status === 'error' && (
                  <m.p
                    key="err"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="alert"
                    className="rounded-2xl bg-red-500/10 px-4 py-3 text-sm text-red-600"
                  >
                    {error || 'Failed to send message. Please try again.'}
                  </m.p>
                )}
              </AnimatePresence>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-fg-faint">All fields are required.</p>
                <Magnetic>
                  <button type="submit" disabled={status === 'loading'} className="btn-primary min-w-[11rem] disabled:opacity-60">
                    {status === 'loading' ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" />
                        Sending…
                      </>
                    ) : (
                      'Send message'
                    )}
                  </button>
                </Magnetic>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="grid gap-2">
      <span className="text-xs text-fg-muted">{label}</span>
      <input required type="text" {...props} className="field" />
    </label>
  )
}
