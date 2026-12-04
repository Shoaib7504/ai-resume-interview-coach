"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Button from "../components/ui/Button";
import { useCurrentUser, useLogout } from "../hooks/useAuth";

export default function DashboardPage() {
  const router = useRouter();
  const { data: user, isLoading, isError } = useCurrentUser();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();

  useEffect(() => {
    if (isError) {
      router.push("/login");
    }
  }, [isError, router]);

  if (isLoading || isError || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p>Loading...</p>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md rounded-xl border border-neutral-200 p-6 shadow-sm dark:border-neutral-800">
        <h1 className="text-2xl font-semibold">Welcome, {user.name}</h1>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{user.email}</p>
        <div className="mt-6">
          <Button onClick={() => logout()} isLoading={isLoggingOut}>
            Logout
          </Button>
        </div>
      </div>
    </main>
  );
}
