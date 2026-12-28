export default function AdminLoading() {
  return (
    <div dir="ltr" className="flex min-h-screen items-center justify-center">
      <div className="flex items-center gap-3 text-sm text-fog-500">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-beam border-t-transparent" />
        Loading dashboard…
      </div>
    </div>
  );
}
