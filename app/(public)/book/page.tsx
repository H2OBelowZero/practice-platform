import { supabaseServer } from "@/lib/supabase/server";
import { BOOKING_DEMO } from "@/lib/booking/entry";
import { getSlots } from "@/lib/booking/availability";
import { listPublicSessions } from "@/lib/booking/public-sessions";
import { PRACTICE_TITLE, pageMeta } from "@/lib/seo";
import { BookingJourney, type BookingParams } from "./journey";

// Canonical drops the date/slot query so every booking-step URL consolidates on /book.
export const metadata = pageMeta("/book", `Book an appointment – ${PRACTICE_TITLE}`, "See session fees and appointment times before signing in to confirm your booking.", {
  ...(BOOKING_DEMO && { robots: { index: false, follow: false } }),
});

export default async function BookPage({ searchParams }: { searchParams: Promise<BookingParams> }) {
  const sb = await supabaseServer();
  return <BookingJourney sb={sb} sp={await searchParams} types={await listPublicSessions(sb)} getSlots={getSlots} />;
}
