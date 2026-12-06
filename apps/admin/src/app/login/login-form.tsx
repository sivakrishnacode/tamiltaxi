"use client";

import { Loader2Icon } from "lucide-react";
import { useState, useTransition } from "react";

import { PasswordInput } from "@/components/common/password-input";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { emailError } from "@/lib/admin-login";
import { signIn } from "@/lib/auth-actions";

export function LoginForm({ next }: { next?: string }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const problem = emailError(email) ?? (password ? null : "Enter your password");
    if (problem) {
      setError(problem);
      return;
    }
    setError(null);
    startTransition(async () => {
      // On success the action redirects, so a result only comes back on failure.
      const res = await signIn(email, password, next);
      if (!res.ok) {
        setError(res.error);
        setPassword("");
      }
    });
  }

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          autoFocus
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? "login-error" : undefined}
          className="h-11 text-base"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <PasswordInput
          id="password"
          name="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? "login-error" : undefined}
          className="h-11 text-base"
        />
      </div>
      {error && (
        <p id="login-error" role="alert" className="text-sm text-error">
          {error}
        </p>
      )}
      <Button type="submit" size="lg" className="h-11 w-full text-sm" disabled={isPending}>
        {isPending && <Loader2Icon className="animate-spin" />}
        Sign in
      </Button>
      <p className="text-center text-sm text-muted-foreground">Forgot your password? Ask an owner to set a new one in Team › Staff.</p>
    </form>
  );
}
