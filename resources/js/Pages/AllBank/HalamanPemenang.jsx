import { Head, Link } from "@inertiajs/react";
import {
    ArrowBackRounded,
    CardGiftcardRounded,
    RefreshRounded,
    ShieldOutlined,
} from "@mui/icons-material";

export default function AllBankHalamanPemenang({
    basePath = "/all-bank",
}) {
    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#075bd8] px-5 py-10 font-sans text-white sm:px-8">
            <Head title="Keputusan Pemenang - SemakHadiah" />

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(255,255,255,0.2),transparent_25%),radial-gradient(circle_at_85%_85%,rgba(35,137,255,0.65),transparent_35%)]" />
            <div className="absolute -left-32 bottom-[-180px] h-96 w-96 rounded-full border-[70px] border-white/5" />
            <div className="absolute -right-24 top-[-150px] h-96 w-96 rounded-full border-[70px] border-white/5" />

            <section className="relative w-full max-w-2xl">
                <div className="rounded-3xl border border-white/20 bg-white/12 p-7 text-center shadow-2xl shadow-blue-950/30 backdrop-blur-xl sm:p-11">
                    <div className="flex items-center justify-center gap-3">
                        <img
                            src="/all_bank/logo.png"
                            alt="SemakHadiah"
                            className="h-13 w-15 rounded-xl bg-white object-contain p-1"
                        />
                        <span className="text-lg font-extrabold">
                            SemakHadiah
                        </span>
                    </div>

                    <span className="mx-auto mt-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-white text-[#0967f2] shadow-xl shadow-blue-950/20">
                        <CardGiftcardRounded sx={{ fontSize: 44 }} />
                    </span>

                    <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.22em] text-blue-100">
                        Keputusan Semakan
                    </p>

                    <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
                        Anda belum menang.
                    </h1>

                    <p className="mx-auto mt-5 max-w-xl text-sm font-medium leading-7 text-white/80 sm:text-lg sm:leading-8">
                        Terima kasih kerana membuat semakan. Sila cuba lagi
                        pada masa akan datang atau semak maklumat anda sekali
                        lagi.
                    </p>

                    <div className="mt-8 flex items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-xs text-white/75">
                        <ShieldOutlined sx={{ fontSize: 18 }} />
                        Keputusan dipaparkan melalui portal SemakHadiah.
                    </div>

                    <div className="mt-7 grid gap-3 sm:grid-cols-2">
                        <Link
                            href={`${basePath}/check-winner`}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-extrabold text-[#075bd8] transition hover:bg-blue-50"
                        >
                            <RefreshRounded fontSize="small" />
                            Semak Sekali Lagi
                        </Link>
                        <Link
                            href={`${basePath}/`}
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-white/20"
                        >
                            <ArrowBackRounded fontSize="small" />
                            Kembali ke Utama
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
