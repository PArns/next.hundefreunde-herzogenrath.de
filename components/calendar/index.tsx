"use client";

import { useSyncExternalStore } from "react";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/react/timegrid";
import listPlugin from "@fullcalendar/react/list";
import classicThemePlugin from "@fullcalendar/react/themes/classic";
import deLocale from "@fullcalendar/react/locales/de";
import googleCalendarPlugin from "@fullcalendar/google-calendar";

import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/classic/theme.css";
import "@fullcalendar/react/themes/classic/palette.css";

const subscribeNoop = () => () => {};

// The calendar shows the current week and fetches events from Google, so it is rendered only in
// the browser: a prerendered copy would show the build date and fire API requests at build time.
function useIsClient() {
  return useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
}

export default function Calendar({
  calendarId,
  googleApiKey,
  className,
}: {
  calendarId: string | undefined;
  googleApiKey: string | undefined;
  className?: string;
}) {
  const isClient = useIsClient();
  const eventData = {
    googleCalendarId: calendarId,
  };

  if (!isClient) {
    return <div className={className} />;
  }

  return (
    <div className={className}>
      <div className="hidden lg:block">
        <FullCalendar
          plugins={[timeGridPlugin, classicThemePlugin, googleCalendarPlugin]}
          initialView="timeGridWeek"
          locale={deLocale}
          googleCalendarApiKey={googleApiKey}
          events={eventData}
          hiddenDays={[1, 2, 3, 4, 5]}
          eventDisplay="block"
          slotMinTime={"11:00:00"}
          slotMaxTime={"20:00:00"}
          slotDuration={"00:15:00"}
          nowIndicator={true}
          businessHours={[
            { daysOfWeek: [6], startTime: "13:30", endTime: "18:00" },
          ]}
        />
      </div>
      <div className="lg:hidden">
        <FullCalendar
          plugins={[listPlugin, classicThemePlugin, googleCalendarPlugin]}
          initialView="listWeek"
          locale={deLocale}
          googleCalendarApiKey={googleApiKey}
          events={eventData}
        />
      </div>
    </div>
  );
}
