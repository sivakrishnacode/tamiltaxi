"use client";

import { BellRingIcon, ClockIcon, MoonIcon, RepeatIcon, SearchIcon, SearchXIcon } from "lucide-react";

import { SaveBar, useSettingsDraft, type SettingsDraft } from "@/components/settings/settings-kit";
import { Card } from "@/components/ui/card";
import { conversionLabel } from "@/lib/automations";
import { formatCount } from "@/lib/format";
import type { ReminderMessage, ReminderSettings, ReminderStats } from "@/lib/types";

import { saveAutomationSettings } from "../../actions";
import { FlowCard, InlineNumber, SectionHeading } from "./flow";
import { MessageList } from "./message-list";

/** The settings typed in a card that have a problem. */
const errorsOf = (form: SettingsDraft, keys: readonly string[]) => keys.flatMap((k) => (form.errors[k] ? [form.errors[k]!] : []));

function reminderStats(s: ReminderStats | undefined) {
  return [
    { label: "Sent · 7 days", value: s ? formatCount(s.sent7d) : "–" },
    { label: "Booked in 1 h", value: s ? formatCount(s.booked7d) : "–", tone: "good" as const },
    { label: "Conversion", value: s ? conversionLabel(s.sent7d, s.booked7d) : "–" },
  ];
}

/**
 * Engage › Automations: the push reminders (with their random messages). Switches and the numbers in the flows are
 * settings, saved together; messages save on their own.
 */
export function AutomationsForm({
  initial,
  isSupported,
  reminders,
  messages,
}: {
  initial: ReminderSettings;
  isSupported: boolean;
  reminders: { search: ReminderStats; routine: ReminderStats } | null;
  messages: ReminderMessage[] | null;
}) {
  const form = useSettingsDraft(initial as unknown as Record<string, number | boolean | string>, saveAutomationSettings);
  const offReminders = !isSupported;

  return (
    <form noValidate onSubmit={form.submit} className="grid gap-8">
      <section className="grid gap-4" aria-label="Push reminders">
        <SectionHeading icon={BellRingIcon} title="Push reminders" description="Bring riders back to book: after a fare check with no booking, and before a trip they take often." />
        <fieldset disabled={offReminders} className="grid min-w-0 items-stretch gap-4 xl:grid-cols-2">
          <FlowCard
            icon={SearchXIcon}
            title="Didn't book"
            channel="PUSH"
            isOn={form.draft.searchReminderEnabled === true}
            onToggle={(v) => form.set("searchReminderEnabled", v)}
            disabled={offReminders}
            flow={[
              { icon: SearchIcon, label: "Fares checked, no booking", tone: "trigger" },
              { icon: ClockIcon, label: <InlineNumber form={form} settingKey="searchReminderDelayMin" label="Minutes to wait" suffix="min later" />, tone: "wait" },
              { icon: BellRingIcon, label: "Push", tone: "send" },
            ]}
            errors={errorsOf(form, ["searchReminderDelayMin"])}
            stats={reminderStats(reminders?.search)}
          >
            <MessageList kinds={["SEARCH_LOCAL", "SEARCH_OUTSTATION"]} messages={messages} disabled={offReminders} />
          </FlowCard>
          <FlowCard
            icon={RepeatIcon}
            title="Usual trip"
            channel="PUSH"
            isOn={form.draft.routineReminderEnabled === true}
            onToggle={(v) => form.set("routineReminderEnabled", v)}
            disabled={offReminders}
            flow={[
              { icon: RepeatIcon, label: <InlineNumber form={form} settingKey="routineMinTrips" label="Days with the same trip" suffix="days, same trip" />, tone: "trigger" },
              { icon: ClockIcon, label: <InlineNumber form={form} settingKey="routineLeadMin" label="Minutes before the usual time" suffix="min before" />, tone: "wait" },
              { icon: BellRingIcon, label: "Push", tone: "send" },
            ]}
            errors={errorsOf(form, ["routineMinTrips", "routineLeadMin"])}
            stats={reminderStats(reminders?.routine)}
          >
            <MessageList kinds={["ROUTINE"]} messages={messages} disabled={offReminders} />
          </FlowCard>
        </fieldset>
        <Card className="flex-row flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 text-sm text-navy-700">
          <span className="flex items-center gap-2 font-medium text-navy-900">
            <MoonIcon className="size-4 text-coral-600" aria-hidden /> Limits for both
          </span>
          <span className="flex flex-wrap items-center gap-1.5">
            None from <InlineNumber form={form} settingKey="reminderQuietStartHour" label="Quiet from (hour, IST)" suffix=":00" /> to
            <InlineNumber form={form} settingKey="reminderQuietEndHour" label="Quiet until (hour, IST)" suffix=":00" /> India time,
          </span>
          <span className="flex items-center gap-1.5">
            at most <InlineNumber form={form} settingKey="reminderDailyCap" label="Reminders per rider a day" suffix="per rider a day" />
          </span>
          {errorsOf(form, ["reminderQuietStartHour", "reminderQuietEndHour", "reminderDailyCap"]).map((e) => (
            <span key={e} className="basis-full text-xs text-error">
              {e}
            </span>
          ))}
        </Card>
      </section>

      <SaveBar form={form} label="Save automations" disabled={offReminders} />
    </form>
  );
}
