package hu.omegacode.meetingnotes

import java.time.Duration
import java.time.Instant
import java.time.LocalDateTime
import java.time.OffsetDateTime
import java.time.ZoneId
import kotlin.math.roundToLong

internal data class MeetingCalendarEvent(
    val title: String,
    val start: Instant,
    val end: Instant,
    val estimatedDuration: Boolean
)

internal fun meetingCalendarEvent(
    title: String,
    startedAt: String,
    durationSeconds: Double,
    zone: ZoneId
): MeetingCalendarEvent? {
    val date = startedAt.trim()
    val start = runCatching { OffsetDateTime.parse(date).toInstant() }.getOrNull()
        ?: runCatching { LocalDateTime.parse(date) }.getOrNull()?.let { local ->
            // Reject nonexistent local times. In an overlap, choose the earlier occurrence.
            zone.rules.getValidOffsets(local).firstOrNull()?.let { local.toInstant(it) }
        }
        ?: return null

    if (start < Instant.parse("0001-01-01T00:00:00Z") || start >= Instant.parse("+10000-01-01T00:00:00Z")) return null
    val millis = (durationSeconds * 1000).roundDurationMillis()
    val duration = millis?.let(Duration::ofMillis) ?: Duration.ofHours(1)
    return MeetingCalendarEvent(title.ifBlank { "Megbeszélés" }, start, start.plus(duration), millis == null)
}

private fun Double.roundDurationMillis(): Long? =
    takeIf { it.isFinite() && it >= 1 && it < Long.MAX_VALUE / 2.0 }?.roundToLong()
