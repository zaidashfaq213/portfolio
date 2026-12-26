'use client'

import { AnimatePresence, m } from 'framer-motion'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { profile } from '@/lib/data'

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
}

const suggestions = ['What does Zaid specialise in?', 'Is he available for freelance?', 'Which stack does he use?']

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      text: `Hi! I'm ${profile.firstName}'s AI assistant. Ask me about his skills, experience and projects — or anything web-development related.`,
      sender: 'bot',
    },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isTyping])

  useEffect(() => {
    if (isOpen) inputRef.current?.focus()
    const onKey = (e: globalThis.KeyboardEvent) => e.key === 'Escape' && setIsOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen])

  const send = async (text = input) => {
    const value = text.trim()
    if (!value || isTyping) return

    setMessages((prev) => [...prev, { id: `${Date.now()}`, text: value, sender: 'user' }])
    setInput('')
    setIsTyping(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: value }),
      })
      if (!res.ok) throw new Error('Failed to get response from the server')
      const data = await res.json()
      setMessages((prev) => [...prev, { id: `${Date.now()}-b`, text: data.response, sender: 'bot' }])
    } catch (error) {
      console.error('Error calling chat API:', error)
      setMessages((prev) => [
        ...prev,
        { id: `${Date.now()}-e`, text: "Sorry, I'm having trouble connecting right now. Please try again later.", sender: 'bot' },
      ])
    } finally {
      setIsTyping(false)
    }
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <m.button
            key="launcher"
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open AI assistant"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1, transition: { delay: 1.2 } }}
            exit={{ opacity: 0, scale: 0.6 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-fg py-3 pl-3 pr-5 text-sm font-medium text-ink shadow-[0_20px_50px_-15px_rgba(15,23,42,0.16)] md:bottom-8 md:right-8"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-accent">
              <Spark />
            </span>
            Ask AI
          </m.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <m.div
            role="dialog"
            aria-label={`${profile.firstName}'s AI assistant`}
            className="fixed bottom-4 right-4 z-50 flex h-[min(36rem,calc(100svh-2rem))] w-[calc(100vw-2rem)] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-line bg-ink-900/95 shadow-[0_40px_120px_-20px_rgba(15,23,42,0.16)] backdrop-blur-xl sm:w-[24rem] md:bottom-8 md:right-8"
            initial={{ opacity: 0, scale: 0.9, y: 20, rotateX: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-ink">
                  <Spark />
                </span>
                <div>
                  <p className="text-sm font-medium">{profile.firstName}&apos;s AI assistant</p>
                  <p className="flex items-center gap-1.5 text-xs text-fg-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Online
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close assistant"
                className="grid h-9 w-9 place-items-center rounded-full text-fg-muted transition-colors hover:bg-fg/5 hover:text-fg"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                  <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-5" aria-live="polite">
              {messages.map((msg) => (
                <m.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <p
                    className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'rounded-br-md bg-accent text-ink'
                        : 'rounded-bl-md border border-line bg-ink-800 text-fg'
                    }`}
                  >
                    {msg.text}
                  </p>
                </m.div>
              ))}

              {messages.length === 1 && !isTyping && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="rounded-full border border-line px-3 py-1.5 text-xs text-fg-muted transition-colors hover:border-accent/50 hover:text-fg"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {isTyping && (
                <div className="flex w-fit gap-1 rounded-2xl rounded-bl-md border border-line bg-ink-800 px-4 py-3.5" aria-label="Assistant is typing">
                  {[0, 1, 2].map((d) => (
                    <m.span
                      key={d}
                      className="h-1.5 w-1.5 rounded-full bg-fg-muted"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity, delay: d * 0.15 }}
                    />
                  ))}
                </div>
              )}
              <div ref={endRef} />
            </div>

            <div className="border-t border-line p-3">
              <div className="flex items-center gap-2 rounded-full border border-line bg-ink-800 p-1.5 pl-4 focus-within:border-accent/50">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder="Ask anything…"
                  aria-label="Message"
                  className="flex-1 bg-transparent text-sm text-fg placeholder:text-fg-faint focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => send()}
                  disabled={!input.trim() || isTyping}
                  aria-label="Send message"
                  className="grid h-9 w-9 place-items-center rounded-full bg-accent text-ink transition-opacity disabled:opacity-40"
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
                    <path d="M3 8h10m0 0L8.5 3.5M13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}

function Spark() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
      <path d="M8 0l1.8 6.2L16 8l-6.2 1.8L8 16l-1.8-6.2L0 8l6.2-1.8L8 0z" />
    </svg>
  )
}
