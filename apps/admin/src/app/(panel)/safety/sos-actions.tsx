"use client";

import { CheckCheckIcon, HandIcon, Loader2Icon, PhoneForwardedIcon } from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SOS_HANDOFF_CHOICES, SOS_HANDOFF_NOTE_MAX, type SosHandoffTo, type SosStatus } from "@/lib/safety";

import { acknowledgeSos, handOffSos, resolveSos } from "../actions";

/**
 * Acknowledge an open SOS; record who it was handed to (112, the police station, family); resolve (with a note) or
 * mark a false alarm. All are audit logged by the API.
 */
export function SosActions({ id, tripId, status }: { id: string; tripId: string; status: SosStatus }) {
  const [isOpen, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [isHandOffOpen, setHandOffOpen] = useState(false);
  const [handTo, setHandTo] = useState<SosHandoffTo | null>(null);
  const [handNote, setHandNote] = useState("");
  const [isPending, startTransition] = useTransition();

  if (status === "RESOLVED" || status === "FALSE_ALARM") return null;

  function ack() {
    startTransition(async () => {
      const res = await acknowledgeSos(id, tripId);
      if (res.ok) toast.success(res.message);
      else toast.error(res.error);
    });
  }

  function openHandOff(open: boolean) {
    setHandOffOpen(open);
    if (!open) {
      setHandTo(null);
      setHandNote("");
    }
  }

  function handOff() {
    if (!handTo) return;
    startTransition(async () => {
      const res = await handOffSos(id, tripId, handTo, handNote);
      if (res.ok) {
        toast.success(res.message);
        openHandOff(false);
      } else toast.error(res.error);
    });
  }

  function close(to: "RESOLVED" | "FALSE_ALARM") {
    startTransition(async () => {
      const res = await resolveSos(id, tripId, to, note);
      if (res.ok) {
        toast.success(res.message);
        setOpen(false);
        setNote("");
      } else toast.error(res.error);
    });
  }

  return (
    <div className="relative z-10 flex flex-wrap gap-2">
      {status === "OPEN" && (
        <Button size="sm" onClick={ack} disabled={isPending}>
          {isPending ? <Loader2Icon className="animate-spin" /> : <HandIcon />} Acknowledge
        </Button>
      )}
      <Dialog open={isHandOffOpen} onOpenChange={openHandOff}>
        <Button size="sm" variant="outline" onClick={() => openHandOff(true)} disabled={isPending}>
          <PhoneForwardedIcon /> Handed to…
        </Button>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Who did you hand this SOS to?</DialogTitle>
            <DialogDescription>
              It shows on the SOS with your name and the time, and goes in the audit log.{status === "OPEN" && " This also acknowledges the SOS."}
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Handed to">
            {SOS_HANDOFF_CHOICES.map((c) => (
              <Button
                key={c.to}
                type="button"
                variant={handTo === c.to ? "default" : "outline"}
                role="radio"
                aria-checked={handTo === c.to}
                onClick={() => setHandTo(c.to)}
              >
                {c.label}
              </Button>
            ))}
          </div>
          <div className="space-y-2">
            <Label htmlFor={`sos-handoff-note-${id}`}>Note (optional)</Label>
            <Textarea
              id={`sos-handoff-note-${id}`}
              value={handNote}
              maxLength={SOS_HANDOFF_NOTE_MAX}
              onChange={(e) => setHandNote(e.target.value)}
              placeholder="What they said, a reference number…"
            />
            <p className="text-right text-xs text-muted-foreground tabular-nums">
              {handNote.trim().length}/{SOS_HANDOFF_NOTE_MAX}
            </p>
          </div>
          <DialogFooter className="gap-2">
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={handOff} disabled={isPending || !handTo}>
              {isPending ? <Loader2Icon className="animate-spin" /> : <PhoneForwardedIcon />} Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={isOpen} onOpenChange={setOpen}>
        <Button size="sm" variant="outline" onClick={() => setOpen(true)} disabled={isPending}>
          <CheckCheckIcon /> Resolve
        </Button>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Close this SOS</DialogTitle>
            <DialogDescription>Say what happened and what you did. It is kept with the SOS and in the audit log.</DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor={`sos-note-${id}`}>Note</Label>
            <Textarea
              id={`sos-note-${id}`}
              value={note}
              maxLength={500}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Called the rider: the driver stopped for fuel, all fine"
            />
          </div>
          <DialogFooter className="gap-2">
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button variant="outline" onClick={() => close("FALSE_ALARM")} disabled={isPending}>
              False alarm
            </Button>
            <Button onClick={() => close("RESOLVED")} disabled={isPending}>
              {isPending ? <Loader2Icon className="animate-spin" /> : <CheckCheckIcon />} Resolve
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
