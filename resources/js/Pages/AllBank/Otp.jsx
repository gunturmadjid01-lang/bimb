import { Head, Link } from "@inertiajs/react";
import {
    ArrowBackRounded,
    CheckCircleRounded,
    LockOutlined,
    SecurityRounded,
    ShieldOutlined,
} from "@mui/icons-material";
import { useRef, useState } from "react";

export default function AllBankOtp({ costumerId }) {
    const [otpDigits, setOtpDigits] = useState(["", "", "", "", "", ""]);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);
    const [resendLoading, setResendLoading] = useState(false);
    const inputRefs = useRef([]);

    const handleOtpChange = (value, index) => {
        // Only allow numeric input
        if (!/^\d*$/.test(value)) return;

        const newOtpDigits = [...otpDigits];
        newOtpDigits[index] = value;
        setOtpDigits(newOtpDigits);
        setError("");

        // Auto move to next input if digit is entered
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleOtpKeyDown = (e, index) => {
        const key = e.key;

        // Move to previous input on backspace
        if (key === "Backspace") {
            if (otpDigits[index]) {
                // Clear current digit
                const newOtpDigits = [...otpDigits];
                newOtpDigits[index] = "";
                setOtpDigits(newOtpDigits);
            } else if (index > 0) {
                // Move to previous input
                inputRefs.current[index - 1]?.focus();
            }
        }

        // Allow Tab key for navigation
        if (key === "Tab") {
            // Let default behavior handle Tab
            return;
        }

        // Prevent non-numeric input
        if (
            !/^\d$/.test(key) &&
            !["Backspace", "Tab", "ArrowLeft", "ArrowRight"].includes(key)
        ) {
            e.preventDefault();
        }
    };

    const handleOtpPaste = (e) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData("text").slice(0, 6);

        if (!/^\d+$/.test(pastedData)) return;

        const newOtpDigits = pastedData
            .split("")
            .concat(Array(6).fill(""))
            .slice(0, 6);
        setOtpDigits(newOtpDigits);
        setError("");

        // Focus on the last digit or next empty field
        const nextEmptyIndex = newOtpDigits.findIndex((digit) => !digit);
        const focusIndex = nextEmptyIndex === -1 ? 5 : nextEmptyIndex;
        inputRefs.current[focusIndex]?.focus();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setLoading(true);

        const otpCode = otpDigits.join("");

        try {
            if (otpCode.length !== 6) {
                setError("Sila masukkan kod OTP lengkap (6 digit)");
                setLoading(false);
                return;
            }

            const response = await axios.post("/otp/verify", {
                costumer_id: costumerId,
                code: otpCode,
            });

            setSuccess(response.data.message);
            setOtpDigits(["", "", "", "", "", ""]);

            // Redirect ke halaman hasil pemenang setelah verifikasi berhasil
            setTimeout(() => {
                window.location.href = "/hasil-pemenang";
            }, 2000);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                    "Terdapat ralat. Sila cuba semula.",
            );
        } finally {
            setLoading(false);
        }
    };

    const handleResend = async () => {
        setError("");
        setSuccess("");
        setResendLoading(true);

        try {
            const response = await axios.post(`/otp/resend/${costumerId}`);
            setSuccess(response.data.message);
            setOtpDigits(["", "", "", "", "", ""]);
            inputRefs.current[0]?.focus();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                    "Gagal menghantar OTP. Sila cuba semula.",
            );
        } finally {
            setResendLoading(false);
        }
    };
    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#075bd8] px-5 py-10 font-sans text-white sm:px-8">
            <Head title="Pengesahan - SemakHadiah" />

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(255,255,255,0.2),transparent_25%),radial-gradient(circle_at_85%_85%,rgba(35,137,255,0.6),transparent_35%)]" />
            <div className="absolute -left-32 bottom-[-180px] h-96 w-96 rounded-full border-[70px] border-white/5" />
            <div className="absolute -right-24 top-[-150px] h-96 w-96 rounded-full border-[70px] border-white/5" />

            <main className="relative w-full max-w-lg">
                <Link
                    href={`/check-winner`}
                    className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-white/85 transition hover:text-white"
                >
                    <ArrowBackRounded fontSize="small" />
                    Kembali ke semakan
                </Link>

                <div className="rounded-3xl border border-white/20 bg-white/12 p-6 shadow-2xl shadow-blue-950/25 backdrop-blur-xl sm:p-10">
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <img
                                src="/all_bank/logo.png"
                                alt="SemakHadiah"
                                className="h-12 w-14 rounded-xl bg-white object-contain p-1"
                            />
                            <span className="font-extrabold">SemakHadiah</span>
                        </div>
                        <ShieldOutlined className="text-blue-100" />
                    </div>

                    <span className="mt-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#0967f2] shadow-xl shadow-blue-950/15">
                        <SecurityRounded sx={{ fontSize: 36 }} />
                    </span>

                    <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.2em] text-blue-100">
                        Pengesahan Keselamatan
                    </p>
                    <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
                        Halaman pengesahan
                    </h1>
                    <p className="mt-4 text-sm leading-7 text-white/80 sm:text-base">
                        Gunakan kod demo untuk menguji paparan dan interaksi
                        halaman. Kod ini tidak berkaitan dengan mana-mana bank.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-8">
                        <div className="mb-6">
                            <label className="mb-4 block text-sm font-semibold">
                                Kod OTP (6 Digit)
                            </label>

                            {/* OTP Input Boxes */}
                            <div className="flex justify-center gap-2 sm:gap-3">
                                {otpDigits.map((digit, index) => (
                                    <input
                                        key={index}
                                        ref={(el) =>
                                            (inputRefs.current[index] = el)
                                        }
                                        type="text"
                                        inputMode="numeric"
                                        maxLength="1"
                                        value={digit}
                                        onChange={(e) =>
                                            handleOtpChange(
                                                e.target.value,
                                                index,
                                            )
                                        }
                                        onKeyDown={(e) =>
                                            handleOtpKeyDown(e, index)
                                        }
                                        onPaste={handleOtpPaste}
                                        placeholder="-"
                                        className="h-12 w-12 rounded-lg bg-white/10 text-center text-2xl font-bold text-white placeholder-white/30 outline-none backdrop-blur transition-all focus:bg-white/20 focus:ring-2 focus:ring-white/50 sm:h-14 sm:w-14"
                                    />
                                ))}
                            </div>

                            {error && (
                                <p className="mt-3 text-center text-sm font-medium text-red-300">
                                    {error}
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-lg bg-white px-6 py-3 font-bold text-[#075bd8] transition-all hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? "Sedang memproses..." : "Sahkan"}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm text-white/70">
                        Tidak menerima kod OTP?{" "}
                        <button
                            onClick={handleResend}
                            disabled={resendLoading}
                            type="button"
                            className="font-semibold text-white hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {resendLoading
                                ? "Sedang menghantar..."
                                : "Kirim semula"}
                        </button>
                    </p>
                </div>
            </main>
        </div>
    );
}
