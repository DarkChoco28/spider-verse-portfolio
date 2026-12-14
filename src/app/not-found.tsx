import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#02030c] px-6 text-center">
      <p className="font-condensed text-xs font-bold uppercase tracking-[0.24em] text-[#00d2ff]">
        DIMENSION ERROR // 404
      </p>
      <h1 className="mt-2 font-brush text-6xl sm:text-7xl text-white -rotate-2 brush-shadow-white">
        404 <span className="text-[#e51923]">LOST</span>
      </h1>
      <p className="mt-4 max-w-md text-sm sm:text-base text-slate-300">
        Halaman yang Anda cari tidak ditemukan di dimensi ini.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center rounded-lg bg-[#e51923] px-6 py-3 font-condensed text-sm font-bold uppercase tracking-[0.18em] text-white shadow-[0_0_24px_rgba(229,25,35,0.4)] transition-colors hover:bg-[#ff2631]"
      >
        KEMBALI KE BERANDA
      </Link>
    </main>
  );
}
