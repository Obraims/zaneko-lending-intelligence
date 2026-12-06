import { useEffect, useRef, useState } from 'react';
import { apiRequest } from '../lib/api';

const STARTERS = [
    'How does the loan review work?',
    'What do the policy checks measure?',
    'What should I do next?',
];

function ChatBubble() {
    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
            />
        </svg>
    );
}

/**
 * Floating help assistant. Answers are produced by the server's /chat route,
 * which reads the signed-in member's own applications and states plainly when
 * Gemini is not configured instead of fabricating a reply.
 */
export default function ChatAgent() {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [draft, setDraft] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const listRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        if (open) inputRef.current?.focus();
    }, [open]);

    useEffect(() => {
        const list = listRef.current;
        if (list) list.scrollTop = list.scrollHeight;
    }, [messages, busy, error]);

    const send = async (text) => {
        const content = text.trim();
        if (!content || busy) return;
        const next = [...messages, { role: 'user', content }].slice(-19);
        setMessages(next);
        setDraft('');
        setError('');
        setBusy(true);
        try {
            const { reply } = await apiRequest('/chat', {
                method: 'POST',
                body: JSON.stringify({ messages: next }),
            });
            setMessages((current) => [...current, { role: 'assistant', content: reply }]);
        } catch (cause) {
            setError(
                cause instanceof Error ? cause.message : 'The assistant could not answer just now.',
            );
        } finally {
            setBusy(false);
        }
    };

    return (
        <>
            {open && (
                <section
                    aria-label="Ask Zaneko assistant"
                    className="fixed bottom-24 right-4 z-50 flex max-h-[min(34rem,calc(100vh-8rem))] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-emerald-500/30 bg-[#08162a] shadow-2xl sm:right-6"
                >
                    <header className="flex items-start justify-between gap-3 border-b border-slate-800 px-4 py-3">
                        <div>
                            <h2 className="font-semibold text-white">Ask Zaneko</h2>
                            <p className="mt-0.5 text-xs text-slate-400">
                                Answers about this loan portal
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            aria-label="Close the assistant"
                            className="rounded-lg border border-slate-700 px-2 py-1 text-xs font-semibold text-slate-300 hover:bg-slate-900"
                        >
                            Close
                        </button>
                    </header>

                    <div
                        ref={listRef}
                        aria-live="polite"
                        className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
                    >
                        {messages.length === 0 && (
                            <div className="space-y-3">
                                <p className="text-sm leading-6 text-slate-300">
                                    I can explain the review steps, what the policy checks measure,
                                    and where your own application stands.
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {STARTERS.map((starter) => (
                                        <button
                                            key={starter}
                                            type="button"
                                            onClick={() => void send(starter)}
                                            className="rounded-full border border-slate-700 px-3 py-1.5 text-left text-xs text-slate-300 hover:border-emerald-500/50 hover:text-emerald-200"
                                        >
                                            {starter}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {messages.map((message, index) => (
                            <p
                                key={`${message.role}-${index}`}
                                className={`max-w-[92%] whitespace-pre-wrap rounded-xl px-3 py-2 text-sm leading-6 ${
                                    message.role === 'user'
                                        ? 'ml-auto bg-emerald-500/15 text-emerald-50'
                                        : 'bg-slate-900 text-slate-200'
                                }`}
                            >
                                {message.role === 'assistant'
                                    ? message.content.replaceAll('**', '')
                                    : message.content}
                            </p>
                        ))}

                        {busy && <p className="text-sm text-slate-400">Zaneko is thinking…</p>}

                        {error && (
                            <p
                                role="alert"
                                className="rounded-lg border border-rose-500/30 bg-rose-950/30 px-3 py-2 text-sm text-rose-200"
                            >
                                {error}
                            </p>
                        )}

                        {messages.length > 0 && !busy && (
                            <p className="text-xs leading-5 text-slate-500">
                                Answers are guidance, not a decision. The loan committee decides.
                            </p>
                        )}
                    </div>

                    <form
                        onSubmit={(event) => {
                            event.preventDefault();
                            void send(draft);
                        }}
                        className="border-t border-slate-800 p-3"
                    >
                        <label className="sr-only" htmlFor="ask-zaneko-input">
                            Your question
                        </label>
                        <textarea
                            id="ask-zaneko-input"
                            ref={inputRef}
                            rows={2}
                            value={draft}
                            maxLength={2000}
                            onChange={(event) => setDraft(event.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === 'Enter' && !event.shiftKey) {
                                    event.preventDefault();
                                    void send(draft);
                                }
                            }}
                            placeholder="Ask about the review, the checks, or your application…"
                            className="w-full resize-none rounded-lg border border-slate-700 bg-[#020810] px-3 py-2 text-sm text-white placeholder:text-slate-500"
                        />
                        <div className="mt-2 flex items-center justify-between gap-2">
                            <span className="text-[11px] text-slate-500">Enter to send · Shift+Enter for a new line</span>
                            <button
                                type="submit"
                                disabled={busy || !draft.trim()}
                                className="rounded-lg bg-emerald-500 px-3 py-1.5 text-sm font-bold text-slate-950 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Send
                            </button>
                        </div>
                    </form>
                </section>
            )}

            <button
                type="button"
                onClick={() => setOpen((current) => !current)}
                aria-expanded={open}
                className="fixed bottom-5 right-4 z-50 flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-sm font-bold text-slate-950 shadow-lg hover:bg-emerald-400 sm:right-6"
            >
                <ChatBubble />
                {open ? 'Close chat' : 'Ask Zaneko'}
            </button>
        </>
    );
}
