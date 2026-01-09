"use client";

import { useState } from "react";
import { Calendar } from "./ui/calendar";

export default function HolidayCalendar({ dates }: { dates?: Date[] }) {
  const [date, setDate] = useState<Date | undefined>(undefined);
  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      numberOfMonths={12}
      pagedNavigation={false}
      //   captionLayout="buttons"
      className="rounded-md border shadow-sm [&_.rdp-months]:flex-wrap"
      modifiers={{
        holiday: dates,
      }}
      modifiersClassNames={{
        holiday: "bg-blue-100 text-blue-900 font-semibold",
      }}
      showOutsideDays
      startMonth={new Date(2025, 0)}
      endMonth={new Date(2025, 11)}
      disableNavigation
    />
  );
}
