"use client";

import { useState } from "react";
import type { AxiosError } from "axios";
import AppShell from "../components/layout/AppShell";
import Input from "../components/ui/Input";
import { useCurrentUser, useUpdateProfile } from "../hooks/useAuth";

export default function ProfilePage() {
    const { data: user } = useCurrentUser();
    const { mutate, isPending, isSuccess, isError, error } = useUpdateProfile();
    const [name, setName] = useState<string | null>(null);
    const [targetRole, setTargetRole] = useState<string | null>(null);

    if (!user) return <AppShell><p className="text-warm-gray">Loading...</p></AppShell>;

    const currentName = name ?? user.name ?? "";
    const currentTargetRole = targetRole ?? user.targetRole ?? "";

    return (
        <AppShell>
            <header>
                <h1 className="text-3xl font-extrabold tracking-tight text-ink">Profile</h1>
                <p className="mt-1.5 text-[15px] text-warm-gray">Your account details and target role.</p>
            </header>

            <section className="mt-6 max-w-xl rounded-3xl border border-line bg-white p-6">
                <div className="flex items-center gap-4">
                    {user.avatar ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={user.avatar} alt="" width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
                    ) : (
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E9EEF5] text-xl font-bold text-navy">
                            {user.name.charAt(0).toUpperCase()}
                        </span>
                    )}
                    <div>
                        <p className="text-lg font-bold text-ink">{user.name}</p>
                        <span className="mt-0.5 inline-block rounded-full bg-[#E9EEF5] px-2.5 py-0.5 text-xs font-semibold text-warm-gray">
                            {user.googleId ? "Google account" : "Email account"}
                        </span>
                    </div>
                </div>

                <form
                    className="mt-6 flex flex-col gap-4"
                    onSubmit={(e) => {
                        e.preventDefault();
                        mutate({ name: currentName.trim(), targetRole: currentTargetRole.trim() });
                    }}
                >
                    <Input label="Name" name="name" value={currentName} onChange={(e) => setName(e.target.value)} />
                    <div>
                        <Input label="Email" name="email" value={user.email} disabled />
                        <p className="mt-1.5 text-xs text-warm-gray">Email can&apos;t be changed — it&apos;s your account identity.</p>
                    </div>
                    <Input
                        label="Target role"
                        name="targetRole"
                        value={currentTargetRole}
                        onChange={(e) => setTargetRole(e.target.value)}
                        placeholder="e.g. Junior Full-Stack Developer"
                    />
                    <p className="text-xs text-warm-gray">
                        Member since {new Date(user.createdAt).toLocaleDateString()}
                    </p>

                    {isSuccess && <p className="text-sm font-medium text-green-700">Profile saved.</p>}
                    {isError && (
                        <p className="text-sm font-medium text-red-600">
                            {(error as AxiosError<{ message?: string }>)?.response?.data?.message ?? "Could not save. Try again."}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={isPending}
                        className="mt-1 self-start rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                        {isPending ? "Saving..." : "Save changes"}
                    </button>
                </form>
            </section>
        </AppShell>
    );
}