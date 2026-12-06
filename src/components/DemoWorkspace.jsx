import { useMemo, useState } from 'react';
import { createDemoWorkspace, DEMO_ROLES } from '../domain/demoSession';
import DeskLayout from './DeskLayout';
import UssdSimulator from './UssdSimulator';
import WorkflowDesk from './WorkflowDesk';

export default function DemoWorkspace({ onExit = null, onSignIn = null }) {
    const client = useMemo(() => createDemoWorkspace(), []);
    const [role, setRole] = useState(DEMO_ROLES[0].role);
    const active = DEMO_ROLES.find((person) => person.role === role) ?? DEMO_ROLES[0];

    const selectRole = (nextRole) => {
        if (nextRole === role) {
            return;
        }
        client.setRole(nextRole);
        setRole(nextRole);
    };

    return (
        <DeskLayout
            subtitle="Interactive demo"
            actions={
                <>
                    {onSignIn && (
                        <button
                            type="button"
                            onClick={onSignIn}
                            className="rounded-lg border border-emerald-500/40 px-3 py-2 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/10"
                        >
                            Create a real account
                        </button>
                    )}
                    {onExit && (
                        <button
                            type="button"
                            onClick={onExit}
                            className="rounded-lg border border-slate-700 px-3 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-900"
                        >
                            Exit demo
                        </button>
                    )}
                </>
            }
        >
            <section className="rounded-xl border border-sky-500/25 bg-sky-950/20 p-5">
                <h1 className="text-lg font-semibold text-white">
                    Three roles, three different desks, one application
                </h1>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-sky-100">
                    Switch role above and the workspace changes with it. A member sees only their own
                    application and its status. A credit officer gets the queue, the staged policy
                    pipeline and a recommendation to record. A loan committee member gets the agenda,
                    the officer&apos;s note, the evidence behind it, and the decision.
                </p>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-sky-100">
                    Actions move the same record between desks: submit as Amina, assess and recommend as
                    Peter, then switch to Grace and decide it. Each step is written to the application
                    history and is visible to the other roles.
                </p>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-sky-200/80">
                    Prototype only: names, amounts, and policy values are illustrative, nothing is saved,
                    no real SACCO is involved, and no loan is approved or disbursed. The assessment stages
                    are the app&apos;s deterministic policy rules, not a language model.
                </p>
            </section>

            <div>
                <div role="tablist" aria-label="Choose the role you want to act as" className="flex flex-wrap gap-2">
                    {DEMO_ROLES.map((person) => {
                        const selected = person.role === role;
                        return (
                            <button
                                key={person.role}
                                type="button"
                                role="tab"
                                aria-selected={selected}
                                onClick={() => selectRole(person.role)}
                                className={`rounded-lg border px-4 py-2 text-sm font-semibold ${
                                    selected
                                        ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200'
                                        : 'border-slate-700 text-slate-300 hover:bg-slate-900'
                                }`}
                            >
                                {person.label}
                            </button>
                        );
                    })}
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                    Now acting as <span className="font-medium text-slate-200">{active.person}</span> ·{' '}
                    {active.description}
                </p>
            </div>

            <WorkflowDesk key={role} client={client} />

            <UssdSimulator client={client} />

            <p className="text-xs leading-5 text-slate-500">
                Credits, rates, and thresholds are demo values defined in source. The real application
                replaces this synthetic store with Firebase-authenticated accounts and Firestore records.
            </p>
        </DeskLayout>
    );
}
