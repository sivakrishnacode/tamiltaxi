"use client";

import { KeyRoundIcon, LogOutIcon } from "lucide-react";
import { useState, useTransition } from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { logout } from "@/lib/auth-actions";
import { formatPhone, initials } from "@/lib/format";

import { MyLoginDialog } from "./my-login-dialog";

/** [email]: their panel sign-in email (null: none yet); undefined while the API can't say (no Email & password item). */
export function UserMenu({ name, phone, email }: { name: string | null; phone: string; email?: string | null }) {
  const label = name?.trim() || "Admin";
  const [isPending, startTransition] = useTransition();
  const [isLoginOpen, setLoginOpen] = useState(false);
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-10 gap-2 px-1.5 sm:px-2" aria-label="Account menu">
            <Avatar className="size-8">
              <AvatarFallback className="bg-coral-50 text-xs font-semibold text-coral-600">
                {name ? initials(name) : "A"}
              </AvatarFallback>
            </Avatar>
            <span className="hidden text-left sm:block">
              <span className="block text-sm leading-tight font-medium text-navy-900">{label}</span>
              <span className="block text-xs leading-tight text-muted-foreground">{formatPhone(phone)}</span>
            </span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel className="font-normal">
            <span className="block text-sm font-medium text-navy-900">{label}</span>
            <span className="block text-xs text-muted-foreground">{formatPhone(phone)} · ADMIN</span>
            {email && <span className="block truncate text-xs text-muted-foreground">{email}</span>}
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {email !== undefined && (
            <DropdownMenuItem onSelect={() => setLoginOpen(true)}>
              <KeyRoundIcon /> Email & password
            </DropdownMenuItem>
          )}
          <DropdownMenuItem
            variant="destructive"
            disabled={isPending}
            onSelect={(e) => {
              e.preventDefault();
              startTransition(() => logout());
            }}
          >
            <LogOutIcon /> {isPending ? "Signing out…" : "Log out"}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {isLoginOpen && email !== undefined && <MyLoginDialog email={email} onClose={() => setLoginOpen(false)} />}
    </>
  );
}
