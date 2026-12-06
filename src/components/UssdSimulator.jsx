import { useState } from 'react';
import { USSD_CODE } from '../domain/ussd';
import { Panel } from './workflow/shared';

const KEYS = ['1', '2', '3', '4', '0'];

export default function UssdSimulator({ client }) {
    const [session, setSession] = useState(null);
    const [screen, setScreen] = useState(null);
    const [input, setInput] = useState('');
    const [error, setError] = useState('');

    const send = (value) => {
        setError('');
        try {
            const reply = client.ussd({ session, input: value });
            setSession(reply.end ? null : reply.session);
            setScreen({ text: reply.text, end: reply.end });
            setInput('');
        } catch (cause) {
            setError(cause instanceof Error ? cause.message : 'The simulated session failed.');
        }
    };

    const dial = () => {
        setSession(null);
        setScreen(null);
        setError('');
        setInput('');
        send('');
    };

    return (
        <Panel
            title="Feature-phone channel (USSD)"
            subtitle="A simulator over the demo store, not a live shortcode"
        >
            <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <div>
                    <p className="text-sm leading-6 text-slate-400">
                        Dial <span className="font-mono text-emerald-300">{USSD_CODE}</span> and step through the
                        menus a member without a smartphone would see. The text comes from{' '}
                        <span className="font-mono text-xs text-slate-300">src/domain/ussd.js</span>, which is the
                        same menu logic a leased shortcode would serve.
                    </p>
                    <ul className="mt-3 space-y-2 text-xs leading-5 text-slate-500">
                        <li>· It always acts as the member (Amina), whatever role you selected above.</li>
                        <li>· Read-only: a session is identified by an unverified phone number, so nothing here submits or decides.</li>
                        <li>· No mobile network is connected; a real channel needs a shortcode and a session gateway.</li>
                    </ul>
                    <button
                        type="button"
                        onClick={dial}
                        className="mt-4 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400"
                    >
                        {screen ? 'Dial again' : `Dial ${USSD_CODE}`}
                    </button>
                </div>

                <div className="rounded-2xl border border-slate-600 bg-[#020810] p-3">
                    <div className="rounded-xl border border-slate-700 bg-[#0b1220] p-3">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                            {USSD_CODE} · session {screen?.end ? 'ended' : 'open'}
                        </p>
                        <pre
                            aria-live="polite"
                            className="mt-2 min-h-[8.5rem] whitespace-pre-wrap break-words font-mono text-xs leading-5 text-emerald-100"
                        >
                            {error ||
                                screen?.text ||
                                'Dial the code to start. Nothing is sent anywhere: the reply is produced on this device.'}
                        </pre>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                        {KEYS.map((key) => (
                            <button
                                key={key}
                                type="button"
                                disabled={!screen || screen.end}
                                onClick={() => send(key)}
                                className="h-9 w-9 rounded-lg border border-slate-700 font-mono text-sm text-slate-200 hover:bg-slate-800 disabled:opacity-40"
                            >
                                {key}
                            </button>
                        ))}
                        <form
                            className="flex min-w-0 flex-1 gap-2"
                            onSubmit={(event) => {
                                event.preventDefault();
                                if (screen && !screen.end) send(input);
                            }}
                        >
                            <input
                                value={input}
                                onChange={(event) => setInput(event.target.value)}
                                placeholder="Type a key"
                                maxLength={12}
                                disabled={!screen || screen.end}
                                className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-[#020810] px-3 py-1.5 font-mono text-sm text-white disabled:opacity-40"
                            />
                            <button
                                type="submit"
                                disabled={!screen || screen.end}
                                className="rounded-lg border border-emerald-500/40 px-3 py-1.5 text-sm font-semibold text-emerald-200 hover:bg-emerald-500/10 disabled:opacity-40"
                            >
                                Send
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </Panel>
    );
}
