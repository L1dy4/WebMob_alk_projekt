package hu.omegacode.meetingnotes

import java.time.Instant
import java.time.ZoneId
import org.junit.Assert.*
import org.junit.Test

class MeetingCalendarTest {
    private val budapest = ZoneId.of("Europe/Budapest")

    @Test fun explicitOffsetAndMidnightCrossing() {
        val event = requireNotNull(meetingCalendarEvent("Késő esti egyeztetés", "2026-07-12T23:45:00+02:00", 1800.0, budapest))
        assertEquals("Késő esti egyeztetés", event.title)
        assertEquals(Instant.parse("2026-07-12T21:45:00Z"), event.start)
        assertEquals(Instant.parse("2026-07-12T22:15:00Z"), event.end)
        assertFalse(event.estimatedDuration)
    }

    @Test fun legacyLocalTimestampsFollowSeasonalOffset() {
        val winter = requireNotNull(meetingCalendarEvent("Téli", "2026-01-09T10:00", Double.NaN, budapest))
        val summer = requireNotNull(meetingCalendarEvent("Nyári", "2026-07-09T10:00", Double.NaN, budapest))
        assertEquals(Instant.parse("2026-01-09T09:00:00Z"), winter.start)
        assertEquals(Instant.parse("2026-07-09T08:00:00Z"), summer.start)
        assertEquals(Instant.parse("2026-07-09T09:00:00Z"), summer.end)
        assertTrue(summer.estimatedDuration)
    }

    @Test fun invalidMissingAndNonexistentLocalTimes() {
        for (invalid in listOf("", "Nincs megadva", "2026-02-30T10:00", "2026-03-29T02:15")) {
            assertNull(meetingCalendarEvent("Teszt", invalid, 120.0, budapest))
        }
    }

    @Test fun repeatedLocalTimeUsesEarlierOccurrence() {
        val event = requireNotNull(meetingCalendarEvent("Teszt", "2026-10-25T02:30", 600.0, budapest))
        assertEquals(Instant.parse("2026-10-25T00:30:00Z"), event.start)
    }
}
