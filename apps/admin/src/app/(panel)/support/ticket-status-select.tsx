"use client";

import { CheckCheckIcon, Loader2Icon, SendIcon } from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { humanize } from "@/lib/format";
import { TICKET_REPLY_MAX, TICKET_STATUSES, type TicketStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

import { setTicketStatus } from "../actions";

const TONE: Record<TicketStatus, string> = {
  OPEN: "bg-warning-tint text-warning-text border-transparent",
  IN_PROGRESS: "bg-coral-50 text-coral-700 border-transparent",
  RESOLVED: "bg-success-tint text-success-text border-transparent",
};

/**
 * OPEN / IN_PROGRESS / RESOLVED → PATCH /admin/tickets/:id. Resolved first asks for a message to [name] (optional):
 * the API pushes it to their app and keeps it on the ticket.
 */
export function TicketStatusSelect({ ticketId, status, name }: { ticketId: string; status: TicketStatus; name: string }) {
  const [value, setValue] = useState(status);
  const [isResolving, setResolving] = useState(false);
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();
  const hasMessage = message.trim().length > 0;

  function save(next: TicketStatus, text?: string) {
    const prev = value;
    setValue(next);
    startTransition(async () => {
      const res = await setTicketStatus(ticketId, next, text);
      if (res.ok) {
        toast.success(text?.trim() ? `Resolved. ${name} gets your message` : `Ticket marked ${humanize(next).toLowerCase()}`);
        setResolving(false);
        setMessage("");
      } else {
        setValue(prev);
        toast.error(res.error);
      }
    });
  }

  return (
    <>
      <Select
        value={value}
        disabled={isPending}
        onValueChange={(next) => (next === "RESOLVED" ? setResolving(true) : save(next as TicketStatus))}
      >
        <SelectTrigger size="sm" className={cn("relative z-10 w-36 font-medium", TONE[value])} aria-label="Ticket status">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {TICKET_STATUSES.map((s) => (
            <SelectItem key={s} value={s}>
              {humanize(s)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Dialog open={isResolving} onOpenChange={(open) => !isPending && setResolving(open)}>
        <DialogContent>
          <form
            className="grid gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              save("RESOLVED", message);
            }}
          >
            <DialogHeader>
              <DialogTitle>Resolve this ticket</DialogTitle>
              <DialogDescription>{name} gets your message as a notification, and it shows on the ticket in their app.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-1.5">
              <Label htmlFor={`ticket-reply-${ticketId}`}>Message (optional)</Label>
              <Textarea
                id={`ticket-reply-${ticketId}`}
                value={message}
                rows={4}
                maxLength={TICKET_REPLY_MAX}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="e.g. Your profile photo is approved now. Open the app and tap Go online."
                autoFocus
              />
              <p className="text-xs text-muted-foreground">Leave it empty to resolve without telling them.</p>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline" disabled={isPending}>
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit" disabled={isPending}>
                {isPending ? <Loader2Icon className="animate-spin" /> : hasMessage ? <SendIcon /> : <CheckCheckIcon />}
                {hasMessage ? "Resolve and send" : "Resolve"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
