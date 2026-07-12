import { useState } from "react";
import { forgotPassword } from "../services/authService";
import Button from "../components/Button";

export default function ForgotPassword() {

    const [email, setEmail] = useState("");

    const [message, setMessage] = useState("");

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            const res = await forgotPassword(email);

            setMessage(res.data.message);

        } catch (err) {

            setMessage(
                err.response?.data?.message ||
                "Terjadi kesalahan."
            );

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="min-h-screen flex justify-center items-center bg-gray-100">

            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-xl shadow-md w-96"
            >

                <h2 className="text-2xl font-bold mb-6">

                    Lupa Password

                </h2>

                <input
                    type="email"
                    placeholder="Masukkan email"
                    className="w-full border p-3 rounded mb-4"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <Button
                    type="submit"
                    disabled={loading}
                >

                    {loading
                        ? "Mengirim..."
                        : "Kirim Link Reset"}

                </Button>

                {message && (

                    <p className="mt-4 text-center">

                        {message}

                    </p>

                )}

            </form>

        </div>
    );
}