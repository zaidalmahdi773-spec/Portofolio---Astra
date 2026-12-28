import Link from "next/link";

export default function NotFound() {
  return (
    <main dir="rtl" className="flex min-h-screen items-center justify-center px-6 text-center">
      <div>
        <p className="text-sm tracking-[0.3em] text-fog-500">404</p>
        <h1 className="display mt-4 text-4xl text-fog-100">الصفحة غير موجودة</h1>
        <p className="mt-3 text-fog-500">
          الرابط الذي فتحته غير موجود. جرّب العودة للرئيسية.
        </p>
        <Link
          href="/ar"
          className="mt-8 inline-block rounded-full bg-beam px-6 py-3 text-sm font-semibold text-ink-950 hover:opacity-90"
        >
          العودة للرئيسية
        </Link>
      </div>
    </main>
  );
}
