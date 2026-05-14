
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function Transfers() {

    const [formData, setFormData] = useState({
        assetName: "",
        fromBase: "",
        toBase: "",
        quantity: "",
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
                "http://localhost:5000/api/transfers",
                formData
            );

            toast.success(res.data.message);

            setFormData({
                assetName: "",
                fromBase: "",
                toBase: "",
                quantity: "",
            });

        } catch (error) {

            toast.error("Transfer Failed");

        }
    };

    return (

        <div className="min-h-screen flex items-center justify-center">

            <div className="w-full max-w-2xl bg-[#1e293b] p-10 rounded-2xl shadow-2xl border border-gray-700">

                <h1 className="text-4xl font-bold text-center text-green-500 mb-2">
                    Asset Transfer Center
                </h1>

                <p className="text-center text-gray-400 mb-8">
                    Move military assets between operational bases
                </p>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    <input
                        type="text"
                        name="assetName"
                        placeholder="Asset Name"
                        value={formData.assetName}
                        onChange={handleChange}
                        className="w-full p-4 rounded-lg bg-[#334155] border border-gray-600 outline-none"
                    />

                    <div className="grid grid-cols-2 gap-4">

                        <input
                            type="text"
                            name="fromBase"
                            placeholder="From Base"
                            value={formData.fromBase}
                            onChange={handleChange}
                            className="w-full p-4 rounded-lg bg-[#334155] border border-gray-600 outline-none"
                        />

                        <input
                            type="text"
                            name="toBase"
                            placeholder="To Base"
                            value={formData.toBase}
                            onChange={handleChange}
                            className="w-full p-4 rounded-lg bg-[#334155] border border-gray-600 outline-none"
                        />

                    </div>

                    <input
                        type="number"
                        name="quantity"
                        placeholder="Quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        className="w-full p-4 rounded-lg bg-[#334155] border border-gray-600 outline-none"
                    />

                    <button
                        type="submit"
                        className="w-full bg-green-600 hover:bg-green-700 transition duration-300 p-4 rounded-lg text-lg font-semibold"
                    >
                        Transfer Asset
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Transfers;