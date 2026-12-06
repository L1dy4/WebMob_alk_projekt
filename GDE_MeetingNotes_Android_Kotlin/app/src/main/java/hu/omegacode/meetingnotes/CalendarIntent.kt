package hu.omegacode.meetingnotes

import android.content.Intent
import android.provider.CalendarContract

internal fun calendarInsertIntent(event: MeetingCalendarEvent): Intent =
    Intent(Intent.ACTION_INSERT, CalendarContract.Events.CONTENT_URI).apply {
        putExtra(CalendarContract.Events.TITLE, event.title)
        putExtra(CalendarContract.EXTRA_EVENT_BEGIN_TIME, event.start.toEpochMilli())
        putExtra(CalendarContract.EXTRA_EVENT_END_TIME, event.end.toEpochMilli())
        if (event.estimatedDuration) {
            putExtra(CalendarContract.Events.DESCRIPTION, "A befejezés becsült, 60 perces időtartam alapján.")
        }
    }
