export default function Loading() {
  return (
    <div role="status" aria-label="Loading" className="wrap py-24">
      <div className="h-4 w-32 animate-pulse rounded bg-hairline" />
      <div className="mt-6 h-12 max-w-2xl animate-pulse rounded bg-hairline" />
      <div className="mt-4 h-5 max-w-xl animate-pulse rounded bg-hairline" />
    </div>
  );
}
