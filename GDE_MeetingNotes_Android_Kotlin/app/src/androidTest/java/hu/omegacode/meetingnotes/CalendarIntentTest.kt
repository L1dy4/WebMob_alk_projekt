package hu.omegacode.meetingnotes

import android.content.Intent
import android.provider.CalendarContract
import androidx.test.ext.junit.runners.AndroidJUnit4
import java.time.ZoneId
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class CalendarIntentTest {
    @Test fun opensUserControlledInsertWithExpectedFields() {
        val event = requireNotNull(meetingCalendarEvent(
            "Egyeztetés", "2026-06-08T23:45:00+02:00", Double.NaN, ZoneId.of("Europe/Budapest")
        ))
        val intent = calendarInsertIntent(event)
        assertEquals(Intent.ACTION_INSERT, intent.action)
        assertEquals(CalendarContract.Events.CONTENT_URI, intent.data)
        assertEquals("Egyeztetés", intent.getStringExtra(CalendarContract.Events.TITLE))
        assertEquals(event.start.toEpochMilli(), intent.getLongExtra(CalendarContract.EXTRA_EVENT_BEGIN_TIME, -1))
        assertEquals(event.end.toEpochMilli(), intent.getLongExtra(CalendarContract.EXTRA_EVENT_END_TIME, -1))
        assertTrue(intent.getStringExtra(CalendarContract.Events.DESCRIPTION).orEmpty().contains("becsült"))
    }
}
