export default function Loading() {
  return (
    <div role="status" className="booking-placeholder skeleton max-w-3xl space-y-4">
      <span className="sr-only">Loading appointment options…</span>
      <div className="h-10 w-2/3 rounded-xl bg-sage-100" />
      <div className="h-6 w-1/2 rounded-xl bg-sage-100" />
      {[1, 2, 3].map((row) => <div key={row} className="h-24 rounded-card bg-sage-100" />)}
    </div>
  );
}
