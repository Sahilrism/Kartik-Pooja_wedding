import type { Ceremony, Venue } from "./wedding-config";

export const hasCoordinates = (venue: Venue) => Number.isFinite(venue.latitude) && Number.isFinite(venue.longitude);
export const googleMapsUrl = (venue: Venue) => hasCoordinates(venue) ? `https://www.google.com/maps/search/?api=1&query=${venue.latitude}%2C${venue.longitude}` : venue.googleMapsUrl;
export const appleMapsUrl = (venue: Venue) => hasCoordinates(venue) ? `https://maps.apple.com/?daddr=${venue.latitude},${venue.longitude}` : undefined;
export const preferredMapsUrl = (venue: Venue) => /iPad|iPhone|iPod/.test(navigator.userAgent) ? appleMapsUrl(venue) ?? googleMapsUrl(venue) : googleMapsUrl(venue) ?? appleMapsUrl(venue);

export function calendarFile(ceremony: Ceremony, coupleNames: string) {
  if (!ceremony.dateISO) return null;
  const day = ceremony.dateISO.replaceAll("-", "");
  const escape = (value: string) => value.replace(/[\\,;]/g, "\\$&").replace(/\n/g, "\\n");
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "BEGIN:VEVENT", `UID:${ceremony.key}-${day}@wedding-invitation`, `DTSTART;VALUE=DATE:${day}`, `SUMMARY:${escape(`${coupleNames} — ${ceremony.title}`)}`, `LOCATION:${escape(`${ceremony.venue.name}, ${ceremony.venue.address}`)}`, `DESCRIPTION:${escape(ceremony.description)}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
}
