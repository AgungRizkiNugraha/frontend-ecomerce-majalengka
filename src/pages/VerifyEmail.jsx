import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { CheckCircle, XCircle } from "lucide-react";
import Button from "../components/Button";
import { verifyEmail } from "../services/authService";

export default function VerifyEmail() {

    const [searchParams] = useSearchParams();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);

    const [success, setSuccess] = useState(false);

    const [message, setMessage] = useState("");

    useEffect(() => {

        console.log("VERIFY PAGE");

        const token = searchParams.get("token");

        if (!token) {

            setLoading(false);

            setSuccess(false);

            setMessage("Token tidak ditemukan.");

            return;
        }

        const verify = async () => {
            console.log("VERIFY REQUEST");

            try {

                const res = await verifyEmail(token);

                setSuccess(true);

                setMessage(
                    res.data.message ||
                    "Email berhasil diverifikasi."
                );

            } catch (err) {

                setSuccess(false);

                setMessage(
                    err.response?.data?.message ||
                    "Link verifikasi tidak valid."
                );

            } finally {

                setLoading(false);

            }

        };

        verify();

    }, []);

    return (

        <div className="min-h-screen flex justify-center items-center bg-gray-100">

            <div className="bg-white p-10 rounded-2xl shadow-lg w-[420px] text-center">

                {loading ? (

                    <>
                        <h2 className="text-2xl font-bold">
                            Memverifikasi Email...
                        </h2>

                        <p className="mt-4 text-gray-500">

                            Mohon tunggu sebentar.

                        </p>
                    </>

                ) : success ? (

                    <>

                        <CheckCircle
                            size={80}
                            className="mx-auto text-green-500"
                        />

                        <h2 className="text-3xl font-bold mt-6">

                            Email Berhasil Diverifikasi

                        </h2>

                        <p className="mt-4 text-gray-600">

                            {message}

                        </p>

                        <Button
                            className="mt-8"
                            onClick={() => navigate("/login")}
                        >

                            Login Sekarang

                        </Button>

                    </>

                ) : (

                    <>

                        <XCircle
                            size={80}
                            className="mx-auto text-red-500"
                        />

                        <h2 className="text-3xl font-bold mt-6">

                            Verifikasi Gagal

                        </h2>

                        <p className="mt-4 text-gray-600">

                            {message}

                        </p>

                        <Button
                            className="mt-8"
                            onClick={() => navigate("/register")}
                        >

                            Kembali ke Register

                        </Button>

                    </>

                )}

            </div>

        </div>

    );

}