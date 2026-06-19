import { Head, Link } from "@inertiajs/react";
import {
    AccountBalanceOutlined,
    BeachAccessRounded,
    CardGiftcardRounded,
    CheckCircleOutlineRounded,
    DirectionsCarRounded,
    ExpandMoreRounded,
    HeadsetMicOutlined,
    LockOutlined,
    MenuRounded,
    PaymentsRounded,
    PhoneIphoneOutlined,
    SearchRounded,
    ShieldOutlined,
    SmartphoneRounded,
    TwoWheelerRounded,
    WorkspacePremiumOutlined,
} from "@mui/icons-material";
import { useState } from "react";

const steps = [
    {
        image: "/all_bank/masukan_maklumat.png",
        title: "Masukkan Maklumat",
        description: "Lengkapkan maklumat asas yang diperlukan untuk semakan.",
    },
    {
        image: "/all_bank/pengesahan_data.png",
        title: "Pengesahan Data",
        description: "Sistem menyemak maklumat secara selamat dan teratur.",
    },
    {
        icon: SearchRounded,
        title: "Semakan Kelayakan",
        description: "Rekod promosi dan kelayakan hadiah akan disemak.",
    },
    {
        image: "/all_bank/keputusan_dipaparkan.png",
        title: "Keputusan Dipaparkan",
        description: "Status semakan dipaparkan selepas proses selesai.",
    },
];

const prizes = [
    [DirectionsCarRounded, "Kereta Baharu"],
    [TwoWheelerRounded, "Motosikal Baharu"],
    [SmartphoneRounded, "Telefon Pintar"],
    [PaymentsRounded, "Hadiah Tunai"],
    [BeachAccessRounded, "Percutian Eksklusif"],
];

const benefits = [
    [ShieldOutlined, "100% Selamat", "Sistem keselamatan berlapis."],
    [LockOutlined, "Sulit & Terjamin", "Maklumat peribadi dilindungi."],
    [CheckCircleOutlineRounded, "Percuma", "Perkhidmatan semakan percuma."],
    [
        HeadsetMicOutlined,
        "Sokongan Pelanggan",
        "Bantuan tersedia apabila diperlukan.",
    ],
];

const faqs = [
    [
        "Adakah perkhidmatan ini percuma?",
        "Ya. Tiada bayaran dikenakan untuk membuat semakan hadiah.",
    ],
    [
        "Bilakah keputusan semakan akan diketahui?",
        "Keputusan akan dipaparkan selepas proses semakan selesai.",
    ],
    [
        "Adakah maklumat saya selamat?",
        "Halaman ini ialah paparan landing page dan belum menghantar sebarang maklumat.",
    ],
];

export default function AllBankHome({ basePath = "/all-bank" }) {
    const [openFaq, setOpenFaq] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);

    const goToCheck = () => {
        document
            .getElementById("semakan")
            ?.scrollIntoView({ behavior: "smooth", block: "center" });
    };

    return (
        <div className="min-h-screen bg-white font-sans text-[#0b1739]">
            <Head title="SemakHadiah - Semakan Hadiah Semua Bank" />

            <header className="sticky top-0 z-50 border-b border-[#e8effc] bg-white/95 backdrop-blur">
                <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8">
                    <Link href={`${basePath}/`} className="flex items-center gap-3">
                        <img
                            src="/all_bank/logo.png"
                            alt="SemakHadiah"
                            className="h-12 w-14 object-contain sm:h-14 sm:w-16"
                        />
                        <span className="text-lg font-extrabold tracking-tight sm:text-2xl">
                            Semak<span className="text-[#0967f2]">Hadiah</span>
                        </span>
                    </Link>

                    <div className="hidden items-center gap-7 md:flex">
                        <span className="flex items-center gap-2 text-sm font-semibold text-[#263b64]">
                            <ShieldOutlined className="text-[#0967f2]" />
                            Selamat & Terjamin
                        </span>
                        <button
                            type="button"
                            onClick={goToCheck}
                            className="rounded-xl bg-[#0967f2] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-[#0057da]"
                        >
                            Semak Sekarang
                        </button>
                    </div>

                    <button
                        type="button"
                        aria-label="Buka menu"
                        onClick={() => setMenuOpen((current) => !current)}
                        className="rounded-lg p-2 text-[#0967f2] md:hidden"
                    >
                        <MenuRounded />
                    </button>
                </div>

                {menuOpen && (
                    <div className="border-t border-[#e8effc] bg-white px-5 py-4 md:hidden">
                        <button
                            type="button"
                            onClick={() => {
                                setMenuOpen(false);
                                goToCheck();
                            }}
                            className="w-full rounded-xl bg-[#0967f2] px-5 py-3 text-sm font-bold text-white"
                        >
                            Semak Sekarang
                        </button>
                    </div>
                )}
            </header>

            <main>
                <section className="relative overflow-hidden bg-[#edf5ff]">
                    <div
                        className="absolute inset-0 bg-cover bg-[68%_center] bg-no-repeat sm:bg-center"
                        style={{
                            backgroundImage:
                                "url('/all_bank/jumbotron.jpeg')",
                        }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#f3f8ff] via-[#f3f8ff]/90 to-transparent sm:via-[#f3f8ff]/45" />

                    <div className="relative mx-auto flex min-h-[520px] max-w-7xl items-center px-5 py-16 sm:min-h-[610px] sm:px-8">
                        <div className="max-w-xl">
                            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-xs font-bold text-[#0967f2] shadow-sm backdrop-blur sm:text-sm">
                                <WorkspacePremiumOutlined fontSize="small" />
                                Portal Semakan Hadiah Malaysia
                            </span>
                            <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-6xl">
                                Semak Hadiah Anda{" "}
                                <span className="text-[#0967f2]">Sekarang</span>
                            </h1>
                            <p className="mt-5 max-w-md text-sm leading-7 text-[#4e6080] sm:text-lg sm:leading-8">
                                Semak status hadiah daripada program promosi
                                bank di Malaysia melalui pengalaman yang mudah,
                                pantas dan tersusun.
                            </p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <button
                                    type="button"
                                    onClick={goToCheck}
                                    className="inline-flex items-center gap-2 rounded-xl bg-[#0967f2] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-[#0057da]"
                                >
                                    <CardGiftcardRounded />
                                    Semak Hadiah Sekarang
                                </button>
                                <span className="inline-flex items-center gap-2 rounded-xl bg-white/80 px-5 py-3.5 text-sm font-semibold text-[#263b64] shadow-sm backdrop-blur">
                                    <ShieldOutlined className="text-[#0967f2]" />
                                    Untuk semua bank
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

                <section
                    id="semakan"
                    className="relative z-10 mx-auto -mt-8 max-w-5xl px-5 sm:-mt-14 sm:px-8"
                >
                    <div className="rounded-3xl border border-[#e3ebf8] bg-white p-5 shadow-2xl shadow-blue-900/10 sm:p-8">
                        <div className="flex items-start gap-4">
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0967f2] text-white shadow-lg shadow-blue-500/25">
                                <SearchRounded />
                            </span>
                            <div>
                                <h2 className="text-xl font-bold sm:text-2xl">
                                    Semak Hadiah Anda
                                </h2>
                                <p className="mt-1 text-sm text-[#6b7a96]">
                                    Ruang semakan akan disambungkan kemudian.
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 grid gap-4 md:grid-cols-3">
                            <div className="flex h-[52px] items-center gap-3 rounded-xl border border-[#dfe7f3] px-4 text-sm text-[#8a97ad]">
                                <AccountBalanceOutlined fontSize="small" />
                                Pilih bank
                            </div>
                            <div className="flex h-[52px] items-center gap-3 rounded-xl border border-[#dfe7f3] px-4 text-sm text-[#8a97ad]">
                                <WorkspacePremiumOutlined fontSize="small" />
                                Nombor rujukan promosi
                            </div>
                            <div className="flex h-[52px] items-center gap-3 rounded-xl border border-[#dfe7f3] px-4 text-sm text-[#8a97ad]">
                                <PhoneIphoneOutlined fontSize="small" />
                                Nombor telefon
                            </div>
                        </div>

                        <Link
                            href={`${basePath}/check-winner`}
                            className="mt-4 flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#0967f2] text-sm font-bold text-white transition hover:bg-[#0057da]"
                        >
                            <CardGiftcardRounded fontSize="small" />
                            Buka Halaman Semakan
                        </Link>
                        <p className="mt-3 flex items-center justify-center gap-2 text-center text-xs text-[#7b889f]">
                            <LockOutlined sx={{ fontSize: 15 }} />
                            Paparan reka bentuk sahaja — tiada data dihantar.
                        </p>
                    </div>
                </section>

                <section className="py-20 sm:py-24">
                    <div className="mx-auto max-w-7xl px-5 sm:px-8">
                        <SectionHeading
                            title="Bagaimana Semakan Hadiah Dilakukan?"
                            description="Proses semakan yang mudah, pantas dan teratur."
                        />
                        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {steps.map((step, index) => {
                                const Icon = step.icon;
                                return (
                                    <article
                                        key={step.title}
                                        className="relative rounded-2xl border border-[#e5ecf7] bg-white p-5 text-center shadow-lg shadow-blue-900/5 transition hover:-translate-y-1"
                                    >
                                        <span className="absolute -top-3 left-5 flex h-8 w-8 items-center justify-center rounded-full bg-[#0967f2] text-xs font-extrabold text-white ring-4 ring-white">
                                            {index + 1}
                                        </span>
                                        <div className="mx-auto flex h-36 items-center justify-center">
                                            {step.image ? (
                                                <img
                                                    src={step.image}
                                                    alt=""
                                                    className="h-full w-full object-contain"
                                                />
                                            ) : (
                                                <span className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-50 text-[#0967f2]">
                                                    <Icon sx={{ fontSize: 52 }} />
                                                </span>
                                            )}
                                        </div>
                                        <h3 className="mt-4 font-bold">
                                            {step.title}
                                        </h3>
                                        <p className="mt-2 text-xs leading-6 text-[#6b7a96]">
                                            {step.description}
                                        </p>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                <section className="bg-[#fffaf0] py-20 sm:py-24">
                    <div className="mx-auto max-w-7xl px-5 sm:px-8">
                        <SectionHeading
                            title="Hadiah Menarik Menanti Anda"
                            description="Pelbagai kategori hadiah untuk pemenang bertuah."
                        />
                        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                            {prizes.map(([Icon, label]) => (
                                <article
                                    key={label}
                                    className="rounded-2xl border border-amber-100 bg-white p-4 text-center shadow-sm"
                                >
                                    <div className="flex h-28 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-amber-50 text-[#0967f2]">
                                        <Icon sx={{ fontSize: 58 }} />
                                    </div>
                                    <h3 className="mt-4 text-sm font-bold">
                                        {label}
                                    </h3>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-20 sm:py-24">
                    <div className="mx-auto max-w-6xl px-5 sm:px-8">
                        <SectionHeading
                            title="Untuk Semua Bank di Malaysia"
                            description="Semakan tersedia untuk pelbagai bank utama di Malaysia."
                        />
                        <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-3xl border border-[#e5ebf5] bg-white p-4 shadow-xl shadow-blue-900/8 sm:p-7">
                            <img
                                src="/all_bank/all_image.jpg"
                                alt="Logo bank-bank utama di Malaysia"
                                className="mx-auto h-auto w-full object-contain"
                            />
                        </div>
                    </div>
                </section>

                <section className="bg-[#eef5ff] py-12">
                    <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
                        {benefits.map(([Icon, title, description]) => (
                            <div key={title} className="text-center">
                                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#0967f2] shadow-sm">
                                    <Icon />
                                </span>
                                <h3 className="mt-4 text-sm font-bold">
                                    {title}
                                </h3>
                                <p className="mt-2 text-xs leading-5 text-[#6b7a96]">
                                    {description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="py-20 sm:py-24">
                    <div className="mx-auto max-w-4xl px-5 sm:px-8">
                        <SectionHeading
                            title="Soalan Lazim"
                            description="Jawapan ringkas mengenai halaman semakan hadiah."
                        />
                        <div className="mt-9 divide-y divide-[#e5ebf5] rounded-2xl border border-[#e5ebf5] bg-white px-5 shadow-sm sm:px-7">
                            {faqs.map(([question, answer], index) => (
                                <div key={question}>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setOpenFaq(
                                                openFaq === index ? null : index,
                                            )
                                        }
                                        className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-bold"
                                    >
                                        {question}
                                        <ExpandMoreRounded
                                            className={`shrink-0 text-[#0967f2] transition ${openFaq === index ? "rotate-180" : ""}`}
                                        />
                                    </button>
                                    {openFaq === index && (
                                        <p className="pb-5 text-sm leading-7 text-[#6b7a96]">
                                            {answer}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <footer className="border-t border-[#e5ebf5] bg-white">
                <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 text-center text-xs text-[#78869d] sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:text-left">
                    <span className="font-semibold text-[#263b64]">
                        Semak<span className="text-[#0967f2]">Hadiah</span>
                    </span>
                    <span>
                        © 2026 SemakHadiah. Hak cipta terpelihara.
                    </span>
                </div>
            </footer>
        </div>
    );
}

function SectionHeading({ title, description }) {
    return (
        <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                {title}
            </h2>
            <span className="mx-auto mt-4 block h-1 w-12 rounded-full bg-[#0967f2]" />
            <p className="mt-4 text-sm leading-7 text-[#6b7a96]">
                {description}
            </p>
        </div>
    );
}
