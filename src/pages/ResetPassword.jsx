import { useSearchParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { resetPassword } from "../services/authService";
import Button from "../components/Button";

export default function ResetPassword() {

    const [searchParams] = useSearchParams();

    const navigate = useNavigate();

    const token = searchParams.get("token");

    const [password, setPassword] = useState("");

    const [confirmPassword, setConfirmPassword] = useState("");

    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (password !== confirmPassword) {

            setMessage("Konfirmasi password tidak cocok.");

            return;

        }

        try {

            const res = await resetPassword(
                token,
                password
            );

            alert(res.data.message);

            navigate("/login");

        } catch (err) {

            setMessage(
                err.response?.data?.message ||
                "Reset password gagal."
            );

        }
    };

    return (

        <div className="min-h-screen flex justify-center items-center bg-gray-100">

            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-xl shadow-md w-96"
            >

                <h2 className="text-2xl font-bold mb-6">

                    Reset Password

                </h2>

                <input
                    type="password"
                    placeholder="Password baru"
                    className="w-full border p-3 rounded mb-4"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                />

                <input
                    type="password"
                    placeholder="Konfirmasi password"
                    className="w-full border p-3 rounded mb-4"
                    value={confirmPassword}
                    onChange={(e) =>
                        setConfirmPassword(e.target.value)
                    }
                />

                <Button type="submit">

                    Simpan Password

                </Button>

                {message && (

                    <p className="mt-4 text-center text-red-500">

                        {message}

                    </p>

                )}

            </form>

        </div>
    );
}