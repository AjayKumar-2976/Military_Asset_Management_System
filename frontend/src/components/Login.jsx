import { useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        email: "",
        password: "",

    });

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value,

        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.post(

                "http://localhost:5000/api/auth/login",

                formData
            );

            // save token

            localStorage.setItem(
                "token",
                res.data.token
            );

            // save role

            localStorage.setItem(
                "role",
                res.data.role
            );

            toast.success("Login Successful");

         window.location.href = "/";

        } catch (error) {

            console.log(error);

            toast.error("Login Failed");

        }
    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-[#0a192f]">

            <div className="w-full max-w-md bg-[#1e293b] p-10 rounded-2xl shadow-2xl border border-gray-700">

                <h1 className="text-4xl font-bold text-center text-green-500 mb-2">

                    Military Login

                </h1>

                <p className="text-center text-gray-400 mb-8">

                    Secure Military Access Portal

                </p>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full p-4 rounded-lg bg-[#334155] border border-gray-600 outline-none text-white"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full p-4 rounded-lg bg-[#334155] border border-gray-600 outline-none text-white"
                    />

                    <button
                        type="submit"
                        className="w-full bg-green-600 hover:bg-green-700 transition duration-300 p-4 rounded-lg text-lg font-semibold"
                    >

                        Login

                    </button>

                </form>

            </div>

        </div>
    );
}

export default Login;