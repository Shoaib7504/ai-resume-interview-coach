"use client";

import { useState } from "react";
import Link from "next/link";
import type { AxiosError } from "axios";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { useRegister } from "../hooks/useAuth";
import GoogleLoginButton from "../components/GoogleLoginButton";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { mutate, isPending, error } = useRegister();

  const serverError = (error as AxiosError<{ message?: string }> | null)?.response?.data?.message;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate({ name, email, password });
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md rounded-xl border border-neutral-200 p-6 shadow-sm dark:border-neutral-800">
        <h1 className="mb-6 text-2xl font-semibold">Register</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="Name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {serverError && (
            <p className="text-sm text-red-600" style={{ color: "red" }}>
              {serverError}
            </p>
          )}
          <Button type="submit" isLoading={isPending}>
            Register
          </Button>
        </form>
        <div className="my-4 flex items-center gap-3">
          <span className="h-px flex-1 bg-gray-200" />
          <span className="text-xs text-gray-500">or continue with</span>
          <span className="h-px flex-1 bg-gray-200" />
        </div>
        <GoogleLoginButton />
        <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400">
          Already have an account?{" "}
          <Link href="/login" className="underline">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}
