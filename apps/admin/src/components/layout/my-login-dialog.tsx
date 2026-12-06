"use client";

import { KeyRoundIcon, Loader2Icon } from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { saveMyLogin } from "@/app/(panel)/actions";
import { PasswordInput } from "@/components/common/password-input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { emailError, newPasswordError, PASSWORD_MIN } from "@/lib/admin-login";

/**
 * Account menu › Email & password: the signed-in admin changes their own sign-in. Their current password first, once
 * they have one ([email] null: signed in before email sign-in, so they set both now).
 */
export function MyLoginDialog({ email: currentEmail, onClose }: { email: string | null; onClose: () => void }) {
  const [email, setEmail] = useState(currentEmail ?? "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [isPending, startTransition] = useTransition();
  const hasLogin = currentEmail !== null;
  const emailChanged = email.trim().toLowerCase() !== (currentEmail ?? "");
  const problem =
    emailError(email) ??
    (hasLogin && !emailChanged && !newPassword ? "Nothing to change" : null) ??
    (newPassword || !hasLogin ? newPasswordError(newPassword) : null) ??
    (hasLogin && !currentPassword ? "Enter your current password" : null);

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <form
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (problem) return;
            startTransition(async () => {
              const res = await saveMyLogin({ currentPassword, email, newPassword });
              if (res.ok) {
                toast.success(res.message);
                onClose();
              } else toast.error(res.error);
            });
          }}
        >
          <DialogHeader>
            <DialogTitle>Email & password</DialogTitle>
            <DialogDescription>
              {hasLogin ? "How you sign in to this panel. Your current password confirms the change." : "Set the email and password you will sign in to this panel with."}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-1.5">
            <Label htmlFor="my-email">Email</Label>
            <Input id="my-email" type="email" autoComplete="username" value={email} maxLength={254} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="my-new-password">New password</Label>
            <PasswordInput id="my-new-password" autoComplete="new-password" value={newPassword} maxLength={128} onChange={(e) => setNewPassword(e.target.value)} />
            <p className="text-xs text-muted-foreground">
              {hasLogin ? `Leave it empty to keep your password. A new one needs at least ${PASSWORD_MIN} characters.` : `At least ${PASSWORD_MIN} characters.`}
            </p>
          </div>
          {hasLogin && (
            <div className="grid gap-1.5">
              <Label htmlFor="my-current-password">Current password</Label>
              <PasswordInput id="my-current-password" autoComplete="current-password" value={currentPassword} maxLength={128} onChange={(e) => setCurrentPassword(e.target.value)} />
            </div>
          )}
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" disabled={isPending || !!problem}>
              {isPending ? <Loader2Icon className="animate-spin" /> : <KeyRoundIcon />} Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
