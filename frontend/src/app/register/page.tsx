"use client";

import { useState } from "react";
import Link from "next/link";
import type { AxiosError } from "axios";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Logo from "../components/ui/Logo";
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
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-[28px] border border-line bg-white p-8">
        <div className="flex flex-col items-center text-center">
          <Logo size={44} />
          <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-ink">Create your account</h1>
          <p className="mt-1.5 text-sm text-warm-gray">
            Get an honest AI review of your resume in under a minute.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-4">
          <Input
            label="Name"
            type="text"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            label="Email"
            type="email"
            name="email"
            autoComplete="email"
            spellCheck={false}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Password"
            type="password"
            name="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {serverError && (
            <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {serverError}
            </p>
          )}
          <Button type="submit" isLoading={isPending} className="mt-1 w-full">
            Register
          </Button>
        </form>

        <div className="my-5 flex items-center gap-3">
          <span className="h-px flex-1 bg-line" />
          <span className="text-xs font-medium text-warm-gray">or continue with</span>
          <span className="h-px flex-1 bg-line" />
        </div>
        <GoogleLoginButton />

        <p className="mt-6 text-center text-sm text-warm-gray">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-ink underline underline-offset-2">
            Login
          </Link>
        </p>
      </div>
      <Link href="/" className="mt-5 text-sm font-medium text-warm-gray hover:text-ink">
        Back to home
      </Link>
    </main>
  );
}
