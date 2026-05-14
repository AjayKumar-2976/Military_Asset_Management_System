import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

    const [assets, setAssets] = useState([]);
    const [filteredAssets, setFilteredAssets] = useState([]);
    const [baseFilter, setBaseFilter] = useState("");

    useEffect(() => {

        fetchAssets();

    }, []);

    const fetchAssets = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/purchases"
            );

            setAssets(res.data);

            setFilteredAssets(res.data);

        } catch (error) {

            console.log(error);

        }
    };

    const handleFilter = (e) => {

        const value = e.target.value;

        setBaseFilter(value);

        if (value === "") {

            setFilteredAssets(assets);

        } else {

            const filtered = assets.filter((asset) =>

                asset.base.toLowerCase().includes(
                    value.toLowerCase()
                )
            );

            setFilteredAssets(filtered);
        }
    };

    return (

        <div className="min-h-screen bg-slate-900 text-white p-8">

            <div className="text-center mb-10">

                <h1 className="text-5xl font-bold text-green-500">
                    Military Asset Dashboard
                </h1>

                <p className="mt-4 text-gray-300 text-lg">
                    Military Asset Management System
                </p>

            </div>

            <div className="bg-slate-800 p-6 rounded-xl shadow-lg mb-10">

                <h2 className="text-2xl font-semibold mb-4 text-green-400">
                    Filter By Base
                </h2>

                <input
                    type="text"
                    placeholder="Enter Base Name"
                    value={baseFilter}
                    onChange={handleFilter}
                    className="w-full p-3 rounded-lg bg-slate-700 border border-slate-600 outline-none"
                />

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {
                    filteredAssets.map((asset) => (

                        <div
                            key={asset._id}
                            className="bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-700 hover:scale-105 transition"
                        >

                            <h2 className="text-3xl font-bold text-green-400 mb-4">
                                {asset.assetName}
                            </h2>

                            <p className="text-lg mb-2">
                                <span className="font-semibold">
                                    Type:
                                </span>{" "}
                                {asset.assetType}
                            </p>

                            <p className="text-lg mb-2">
                                <span className="font-semibold">
                                    Quantity:
                                </span>{" "}
                                {asset.quantity}
                            </p>

                            <p className="text-lg">
                                <span className="font-semibold">
                                    Base:
                                </span>{" "}
                                {asset.base}
                            </p>

                        </div>
                    ))
                }

            </div>

        </div>
    );
}

export default Dashboard;