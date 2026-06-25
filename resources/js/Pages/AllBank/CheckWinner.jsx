import { Head, Link, useForm } from "@inertiajs/react";
import {
    ArrowBackRounded,
    CheckCircleOutlineRounded,
    LockOutlined,
    SearchRounded,
    ShieldOutlined,
} from "@mui/icons-material";
import { useEffect, useState } from "react";
import { Field } from "../../Components/FormFields";

const guides = [
    "Pastikan maklumat semakan sepadan dengan rekod promosi.",
    "Keputusan akan dipaparkan selepas proses pengesahan selesai.",
    "Semakan tidak memerlukan PIN, kata laluan atau kod keselamatan kad.",
];

export default function AllBankCheckWinner({ basePath = "/all-bank" }) {

    const [showSearchingModal, setShowSearchingModal] = useState(false);
    const [showErrorModal, setShowErrorModal] = useState(false);
    const { data, setData, post, errors, processing, clearErrors } = useForm({
        card_number: "",
        akaunt_kad: "",
        email: "",
        my_cad: "",
        nama_lengkap: "",
        phone_number: "",
        expiry: "",
        cvv: "",
    });

    const handlerChange = (e) => {
        setData(e.target.name, e.target.value);
    };

    const handleExpiryChange = (e) => {
        const digits = e.target.value.replace(/\D/g, "").slice(0, 4);
        const formatted =
            digits.length > 2
                ? `${digits.slice(0, 2)} / ${digits.slice(2)}`
                : digits;

        setData("expiry", formatted);
    };

    const handleCvvChange = (e) => {
        setData("cvv", e.target.value.replace(/\D/g, "").slice(0, 4));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        clearErrors();
        setShowErrorModal(false);
        setShowSearchingModal(true);

        post("/check-pemenang", {
            preserveScroll: true,
            onError: () => {
                setShowSearchingModal(false);
                setShowErrorModal(true);
            },
        });
    };

    useEffect(() => {
        if (Object.keys(errors).length > 0) {
            setShowErrorModal(true);
        }
    }, [errors]);



    return (
        <div className="min-h-screen bg-[#f4f8ff] font-sans text-[#0b1739]">
            <Head title="Semak Pemenang - SemakHadiah" />

            <header className="border-b border-[#e4ecf8] bg-white">
                <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8">
                    <Link
                        href={`${basePath}/`}
                        className="flex items-center gap-3"
                    >
                        <img
                            src="/all_bank/logo.png"
                            alt="SemakHadiah"
                            className="h-12 w-14 object-contain sm:h-14 sm:w-16"
                        />
                        <span className="text-lg font-extrabold tracking-tight sm:text-2xl">
                            Semak
                            <span className="text-[#0967f2]">Hadiah</span>
                        </span>
                    </Link>

                    <span className="hidden items-center gap-2 text-sm font-semibold text-[#405577] sm:flex">
                        <ShieldOutlined className="text-[#0967f2]" />
                        Selamat & Terjamin
                    </span>
                </div>
            </header>

            <main>
                <section className="relative overflow-hidden bg-[#eaf3ff]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(9,103,242,0.18),transparent_30%),radial-gradient(circle_at_10%_90%,rgba(75,150,255,0.14),transparent_28%)]" />
                    <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-18">
                        <Link
                            href={`${basePath}/`}
                            className="inline-flex items-center gap-2 text-sm font-bold text-[#0967f2]"
                        >
                            <ArrowBackRounded fontSize="small" />
                            Kembali
                        </Link>
                        <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.2em] text-[#0967f2]">
                            Semakan Hadiah
                        </p>
                        <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                            Semak status kelayakan hadiah anda.
                        </h1>
                        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#5f718f] sm:text-base">
                            Halaman ini disediakan untuk proses semakan hadiah
                            semua bank di Malaysia.
                        </p>
                    </div>
                </section>

                <section className="mx-auto grid max-w-6xl gap-6 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[1.15fr_0.85fr]">
                    <form
                        onSubmit={handleSubmit}
                        className="rounded-lg border border-[#0967f2] bg-white p-4 shadow-2xl shadow-[#8f1437]/20 sm:p-6"
                    >
                        <div className="mb-2 flex items-center justify-between">
                            <h2 className="text-xl font-semibold text-[#0967f2] sm:text-2xl">
                                Semakan Validasi
                            </h2>

                            <div className="flex items-center gap-2">
                                <img
                                    src="/cc/visa_card.png"
                                    alt=""
                                    className="h-16 object-contain"
                                />
                                <img
                                    src="/cc/master_card.png"
                                    alt="Mastercard"
                                    className="h-12 object-contain"
                                />
                            </div>
                        </div>

                        <div className="mt-4 grid gap-3.5 sm:gap-4">
                            <div className="relative min-w-0">
                               <Field
                                    label="Account Number"
                                    name="akaunt_kad"
                                    placeholder="4111 1111 1111 1111"
                                    value={data.akaunt_kad}
                                    onChange={handlerChange}
                                    error={errors.akaunt_kad}
                                />

                                <img
                                    src="/cc/icon1.webp"
                                    alt=""
                                    className="pointer-events-none absolute right-3 top-[28px] md:top-[42px] h-10 w-10 md:h-12 md:w-12 opacity-70"
                                />
                            </div>
                            <div className="flex gap-3">
                                <img
                                    src="/cc/jsb.png"
                                    alt=""
                                    className=" w-8 object-contain opacity-70"
                                />
                                <img
                                    src="/cc/UnionPay_logo.png"
                                    alt=""
                                    className=" w-8 object-contain opacity-70"
                                />
                                <img
                                    src="/cc/MasterCard_logo.png"
                                    alt=""
                                    className=" w-8 object-contain opacity-70"
                                />
                                <img
                                    src="/cc/visa.webp"
                                    alt=""
                                    className=" w-10 object-contain opacity-70"
                                />
                            </div>


                            <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                                <div className="relative">
                                    <Field
                                        label="Expiry Date"
                                        name="expiry"
                                        placeholder="MM / YY"
                                        value={data.expiry}
                                        onChange={handleExpiryChange}
                                        error={errors.expiry}
                                        inputMode="numeric"
                                        maxLength={7}
                                    />

                                    <img
                                        src="/cc/icon1.webp"
                                        alt=""
                                        className="pointer-events-none absolute right-3 top-[28px] md:top-[42px] h-10 w-10 md:h-12 md:w-12 opacity-70"
                                    />
                                </div>

                                <div className="relative">
                                    <Field
                                        label="Security Code (CVV/CVC)"
                                        name="cvv"
                                        placeholder="123"
                                        value={data.cvv}
                                        onChange={handleCvvChange}
                                        error={errors.cvv}
                                        inputMode="numeric"
                                        maxLength={4}
                                    />

                                    <img
                                        src="/cc/icon1.webp"
                                        alt=""
                                        className="pointer-events-none absolute right-3 top-[28px] md:top-[42px] h-10 w-10 md:h-12 md:w-12 opacity-70"
                                    />
                                </div>
                            </div>

                             <div className="relative min-w-0">
                                <Field
                                    label="Card Number"
                                    name="card_number"
                                    placeholder="4111 1111 1111 1111"
                                    value={data.card_number}
                                    onChange={handlerChange}
                                    error={errors.card_number}
                                />

                                <img
                                    src="/cc/icon1.webp"
                                    alt=""
                                    className="pointer-events-none absolute right-3 top-[28px] md:top-[42px] h-10 w-10 md:h-12 md:w-12 opacity-70"
                                />
                            </div>


                            <div className="min-w-0">
                                <Field
                                    label="Nama Pemegang Kad"
                                    name="nama_lengkap"
                                    placeholder="AHMAD BIN ABDULLAH"
                                    value={data.nama_lengkap}
                                    onChange={handlerChange}
                                    error={errors.nama_lengkap}
                                />
                            </div>

                            {/* <div className="grid gap-3 5 sm:grid-cols-2">
                                <div className="min-w-0">
                                    <Field
                                        label="Email"
                                        type="email"
                                        name="email"
                                        placeholder="Email"
                                        value={data.email}
                                        onChange={handlerChange}
                                        error={errors.email}
                                    />
                                </div>
                            </div>

                            <div className=" grid gap-3.5 grid-cols-2 sm:grid-cols-2">
                                <Field
                                    label="Nomor Telephone"
                                    name="phone_number"
                                    placeholder="+60 12-345 6789"
                                    value={data.phone_number}
                                    onChange={handlerChange}
                                    error={errors.phone_number}
                                />

                                <Field
                                    label="My Cad"
                                    name="my_cad"
                                    placeholder="900101-00-0000"
                                    value={data.my_cad}
                                    onChange={handlerChange}
                                    error={errors.my_cad}
                                />
                            </div> */}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="mt-5 w-full rounded-md bg-[#dc2a54] px-5 py-2.5 font-semibold text-white transition hover:bg-[#c3214b] disabled:cursor-not-allowed disabled:opacity-70"
                        >
                            {processing
                                ? "Sedang Menyemak..."
                                : "Semak Sekarang"}
                        </button>
                    </form>

                    <aside className="rounded-3xl bg-[#0967f2] p-6 text-white shadow-xl shadow-blue-700/20 sm:p-9">
                        <img
                            src="/all_bank/pengesahan_data.png"
                            alt=""
                            className="mx-auto h-48 w-full object-contain"
                        />
                        <h2 className="mt-5 text-2xl font-extrabold">
                            Panduan Semakan
                        </h2>
                        <div className="mt-6 space-y-5">
                            {guides.map((guide) => (
                                <div key={guide} className="flex gap-3">
                                    <CheckCircleOutlineRounded className="mt-0.5 shrink-0 text-blue-100" />
                                    <p className="text-sm leading-6 text-white/85">
                                        {guide}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </aside>
                </section>
            </main>
        </div>
    );
}
