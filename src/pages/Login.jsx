import { useState } from "react";
import { Mail, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import Input from "../components/Input";
import Button from "../components/Button";  
import { login } from "../services/authService";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
    e.preventDefault();

    console.log("=== LOGIN DIKLIK ===");
    console.log("Email :", email);
    console.log("Password :", password);

    try{
    const res = await login({
    email,
    password,
});

localStorage.setItem("access_token", res.data.token);

console.log(res.data.token)

    } catch (err) {
        console.error("Error :", err);
    }
};


    return (
        <AuthLayout
            title="Welcome Back 👋"
            subtitle="Silahkan login untuk melanjutkan"
            image="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
        >

            <form onSubmit={handleLogin} className="space-y-5 mt-8">

                <Input
                    icon={<Mail size={20}/>}
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <Input
                    icon={<Lock size={20}/>}
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <Button type="submit">
                    Login
                </Button>

            </form>

            <p className="text-center mt-8">

                Belum punya akun?

                <Link
                    to="/register"
                    className="text-indigo-600 ml-2 font-semibold"
                >
                    Register
                </Link>

            </p>

            <div className="flex justify-end mt-2">
    <Link
        to="/forgot-password"
        className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
    >
        Lupa Password?
    </Link>
</div>

        </AuthLayout>
    );
}