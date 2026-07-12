import { useState } from "react";
import { User, Mail, Lock } from "lucide-react";
import { Link,useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import Input from "../components/Input";
import Button from "../components/Button";
import { register } from "../services/authService";

export default function Register() {

    const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    });

    const navigate = useNavigate();

    const handleChange = (e) => {

    setForm({
        ...form,
        [e.target.name]: e.target.value,
    });

    };
const handleRegister = async (e) => {

    e.preventDefault();

    try {

        await register(form);

        alert("Register berhasil");

        navigate("/login");

    } catch (err) {

        alert(err.response?.data?.message || "Register gagal");
    }

};

    return (
        <AuthLayout
            title="Create Account"
            subtitle="Daftar akun baru"
            image="https://images.unsplash.com/photo-1523381210434-271e8be1f52b"
        >

           <form onSubmit={handleRegister} className="space-y-5 mt-8">

                <Input
                    icon={<User size={20}/>}
                    name="name"
                    placeholder="Nama Lengkap"
                    value ={form.name}
                    onChange={handleChange}

                />

                <Input
                    icon={<Mail size={20}/>}
                    name="email"
                    type="email"
                    placeholder="Email"
                    value ={form.email}
                    onChange={handleChange}
                />

                <Input
                    icon={<Lock size={20}/>}
                    name="password"
                    type="password"
                    placeholder="Password"
                    value ={form.password}
                    onChange={handleChange}
                />

                <Button type="submit">
                    Register
                </Button>

            </form>

            <p className="text-center mt-8">

                Sudah punya akun?

                <Link
                    to="/login"
                    className="text-indigo-600 ml-2 font-semibold"
                >
                    Login
                </Link>

            </p>

        </AuthLayout>
    );
}