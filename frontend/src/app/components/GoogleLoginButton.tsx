"use client";

import { useEffect, useRef } from "react";
import { useGoogleLogin } from "../hooks/useAuth";

interface GoogleAccountsId {
  initialize: (config: {
    client_id: string | undefined;
    callback: (res: { credential: string }) => void;
  }) => void;
  renderButton: (
    parent: HTMLElement,
    options: { theme: string; size: string; width: number; text: string }
  ) => void;
}

declare global {
  interface Window {
    google?: {
      accounts: {
        id: GoogleAccountsId;
      };
    };
  }
}

export default function GoogleLoginButton() {
  const ref = useRef<HTMLDivElement>(null);
  const { mutate } = useGoogleLogin();

  useEffect(() => {
    const render = () => {
      if (!window.google || !ref.current) return;
      window.google.accounts.id.initialize({
        client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
        callback: (res: { credential: string }) => mutate(res.credential),
      });
      window.google.accounts.id.renderButton(ref.current, {
        theme: "outline",
        size: "large",
        width: 320,
        text: "continue_with",
      });
    };
    if (window.google) return render();
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.onload = render;
    document.body.appendChild(script);
  }, [mutate]);

  return <div ref={ref} className="flex justify-center" />;
}