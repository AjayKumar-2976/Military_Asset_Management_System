import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function Purchases() {

    const [formData, setFormData] = useState({
        assetName: "",
        assetType: "",
        quantity: "",
        base: "",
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

            await axios.post(
                "http://localhost:5000/api/purchases",
                formData
            );

            toast.success("Asset Added Successfully");

            setFormData({
                assetName: "",
                assetType: "",
                quantity: "",
                base: "",
            });

        } catch (error) {

            toast.error("Error Adding Asset");

        }
    };

    return (

        <div className="max-w-2xl mx-auto bg-[#1e293b] p-8 rounded-2xl shadow-lg">

            <h1 className="text-4xl font-bold text-green-500 mb-8 text-center">
                Add Military Asset
            </h1>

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

                <input
                    type="text"
                    name="assetType"
                    placeholder="Asset Type"
                    value={formData.assetType}
                    onChange={handleChange}
                    className="w-full p-4 rounded-lg bg-[#334155] border border-gray-600 outline-none"
                />

                <input
                    type="number"
                    name="quantity"
                    placeholder="Quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    className="w-full p-4 rounded-lg bg-[#334155] border border-gray-600 outline-none"
                />

                <input
                    type="text"
                    name="base"
                    placeholder="Base"
                    value={formData.base}
                    onChange={handleChange}
                    className="w-full p-4 rounded-lg bg-[#334155] border border-gray-600 outline-none"
                />

                <button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 transition p-4 rounded-lg text-lg font-semibold"
                >
                    Add Asset
                </button>

            </form>

        </div>
    );
}

export default Purchases;