import { useEffect, useState } from 'react';
import { ErrorNote, Panel, Pill } from './shared';

function Row({ label, value }) {
    return (
        <div className="flex items-baseline justify-between gap-4 border-b border-slate-800 py-2.5 text-sm last:border-b-0">
            <dt className="text-slate-400">{label}</dt>
            <dd className="max-w-[62%] break-words text-right font-medium text-slate-200">{value}</dd>
        </div>
    );
}

/** The details held for this member, editable through the existing profile route. */
export default function MemberProfile({ desk }) {
    const { profile, profileError, savingProfile, session } = desk;
    const [editing, setEditing] = useState(false);
    const [fullName, setFullName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');

    useEffect(() => {
        setFullName(profile?.fullName ?? '');
        setPhoneNumber(profile?.phoneNumber ?? '');
    }, [profile]);

    const startEditing = () => {
        setFullName(profile?.fullName ?? '');
        setPhoneNumber(profile?.phoneNumber ?? '');
        setEditing(true);
    };

    const submit = async (event) => {
        event.preventDefault();
        const saved = await desk.saveProfile({
            fullName: fullName.trim(),
            phoneNumber: phoneNumber.trim(),
        });
        if (saved) setEditing(false);
    };

    return (
        <Panel
            title="My member profile"
            subtitle={
                profile
                    ? `Details saved for your membership · updated ${new Date(profile.updatedAt).toLocaleDateString()}`
                    : 'These are the details the SACCO holds for you'
            }
            action={
                editing ? null : (
                    <button
                        type="button"
                        onClick={startEditing}
                        className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm font-semibold text-slate-200 hover:bg-slate-900"
                    >
                        {profile ? 'Edit details' : 'Add my details'}
                    </button>
                )
            }
        >
            {!profile && !editing && (
                <p className="mb-4 rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-sm leading-6 text-amber-100">
                    Your profile is not saved yet. Add your name and phone number so the credit
                    officer knows who the application belongs to.
                </p>
            )}

            {profileError && (
                <div className="mb-4">
                    <ErrorNote>{profileError}</ErrorNote>
                </div>
            )}

            {editing ? (
                <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
                    <label className="text-sm text-slate-300">
                        Full name
                        <input
                            required
                            minLength={2}
                            maxLength={120}
                            autoComplete="name"
                            value={fullName}
                            onChange={(event) => setFullName(event.target.value)}
                            className="mt-2 w-full rounded-lg border border-slate-700 bg-[#020810] px-3 py-2.5 text-white"
                        />
                    </label>
                    <label className="text-sm text-slate-300">
                        Phone number
                        <input
                            required
                            type="tel"
                            autoComplete="tel"
                            placeholder="+254712345678"
                            value={phoneNumber}
                            onChange={(event) => setPhoneNumber(event.target.value)}
                            className="mt-2 w-full rounded-lg border border-slate-700 bg-[#020810] px-3 py-2.5 text-white"
                        />
                        <span className="mt-1 block text-xs text-slate-500">
                            International format. It stays unverified in this prototype.
                        </span>
                    </label>
                    <div className="flex flex-wrap gap-2 sm:col-span-2">
                        <button
                            type="submit"
                            disabled={savingProfile}
                            className="rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400 disabled:opacity-50"
                        >
                            {savingProfile ? 'Saving…' : 'Save details'}
                        </button>
                        <button
                            type="button"
                            onClick={() => setEditing(false)}
                            className="rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:bg-slate-900"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            ) : (
                <dl className="grid gap-x-8 sm:grid-cols-2">
                    <Row label="Full name" value={profile?.fullName ?? 'Not saved yet'} />
                    <Row label="Phone number" value={profile?.phoneNumber ?? 'Not saved yet'} />
                    <Row
                        label="SACCO membership"
                        value={
                            profile?.membershipConfirmed ? (
                                <span className="inline-flex items-center gap-2">
                                    Confirmed
                                    {!profile.phoneNumberVerified && (
                                        <Pill tone="amber">Phone unverified</Pill>
                                    )}
                                </span>
                            ) : (
                                'Not confirmed'
                            )
                        }
                    />
                    <Row label="SACCO" value={session?.saccoId ?? 'Not assigned'} />
                </dl>
            )}
        </Panel>
    );
}
