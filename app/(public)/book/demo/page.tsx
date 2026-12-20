import { sastInstant } from "@/lib/time";
import { BookingJourney, type BookingParams } from "../journey";

export const metadata = { title: "Test booking", robots: { index: false, follow: false } };

const sessions = [
  { id: "00000000-0000-4000-8000-000000000001", name: "Initial consultation", duration_min: 60, format: "in_person", fee_cents: 120000 },
  { id: "00000000-0000-4000-8000-000000000002", name: "Follow-up", duration_min: 50, format: "in_person", fee_cents: 95000 },
  { id: "00000000-0000-4000-8000-000000000003", name: "Video follow-up", duration_min: 50, format: "video", fee_cents: 95000 },
];

async function sampleSlots(id: string, date: string) {
  const times = sessions.find((session) => session.id === id)?.format === "video"
    ? ["09:30", "11:30", "14:30", "16:00"]
    : ["08:00", "10:00", "12:00", "13:30", "15:00"];
  return times.map((time) => sastInstant(date, time)!);
}

export default async function DemoPage({ searchParams }: { searchParams: Promise<BookingParams> }) {
  const params = await searchParams;
  return (
    <>
      <p className="mb-6 max-w-3xl rounded-xl bg-sage-100 px-4 py-3 text-sm text-sage-900">
        <strong>Test mode</strong> · All times and fees are examples. No real booking or payment will be made.
      </p>
      <div key={[params.type, params.date, params.start, params.step].join(":")} className="booking-step">
        <BookingJourney sp={params} types={sessions} getSlots={sampleSlots} demo />
      </div>
    </>
  );
}
