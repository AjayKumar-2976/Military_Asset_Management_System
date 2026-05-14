// import { useState } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";

// function Assignments() {

//     const [formData, setFormData] = useState({
//         assetName: "",
//         base: "",
//         quantity: "",
//         assignedTo: "",
//         purpose: "",
//     });

//     const handleChange = (e) => {

//         setFormData({
//             ...formData,
//             [e.target.name]: e.target.value,
//         });
//     };

//     const handleSubmit = async (e) => {

//         e.preventDefault();

//         try {

//             const res = await axios.post(
//                 "http://localhost:5000/api/assignments",
//                 formData
//             );

//             toast.success(res.data.message);

//             setFormData({
//                 assetName: "",
//                 base: "",
//                 quantity: "",
//                 assignedTo: "",
//                 purpose: "",
//             });

//         } catch (error) {

//             toast.error("Assignment Failed");

//         }
//     };

//     return (

//         <div className="min-h-screen flex items-center justify-center">

//             <div className="w-full max-w-2xl bg-[#1e293b] p-10 rounded-2xl shadow-2xl border border-gray-700">

//                 <h1 className="text-4xl font-bold text-center text-green-500 mb-2">
//                     Assignment Command Center
//                 </h1>

//                 <p className="text-center text-gray-400 mb-8">
//                     Assign military assets for missions and operations
//                 </p>

//                 <form
//                     onSubmit={handleSubmit}
//                     className="space-y-5"
//                 >

//                     <input
//                         type="text"
//                         name="assetName"
//                         placeholder="Asset Name"
//                         value={formData.assetName}
//                         onChange={handleChange}
//                         className="w-full p-4 rounded-lg bg-[#334155] border border-gray-600 outline-none"
//                     />

//                     <input
//                         type="text"
//                         name="base"
//                         placeholder="Base"
//                         value={formData.base}
//                         onChange={handleChange}
//                         className="w-full p-4 rounded-lg bg-[#334155] border border-gray-600 outline-none"
//                     />

//                     <input
//                         type="number"
//                         name="quantity"
//                         placeholder="Quantity"
//                         value={formData.quantity}
//                         onChange={handleChange}
//                         className="w-full p-4 rounded-lg bg-[#334155] border border-gray-600 outline-none"
//                     />

//                     <input
//                         type="text"
//                         name="assignedTo"
//                         placeholder="Assigned To"
//                         value={formData.assignedTo}
//                         onChange={handleChange}
//                         className="w-full p-4 rounded-lg bg-[#334155] border border-gray-600 outline-none"
//                     />

//                     <input
//                         type="text"
//                         name="purpose"
//                         placeholder="Mission Purpose"
//                         value={formData.purpose}
//                         onChange={handleChange}
//                         className="w-full p-4 rounded-lg bg-[#334155] border border-gray-600 outline-none"
//                     />

//                     <button
//                         type="submit"
//                         className="w-full bg-green-600 hover:bg-green-700 transition duration-300 p-4 rounded-lg text-lg font-semibold"
//                     >
//                         Assign Asset
//                     </button>

//                 </form>

//             </div>

//         </div>
//     );
// }

// export default Assignments;



import { useState } from "react";

import axios from "axios";

import { toast } from "react-toastify";

function Assignments() {

    const [formData, setFormData] = useState({

        assetName: "",
        base: "",
        quantity: "",
        assignedTo: "",
        purpose: "",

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

            // GET TOKEN

            const token = localStorage.getItem("token");

            // API REQUEST

            const res = await axios.post(

                "http://localhost:5000/api/assignments",

                formData,

                {
                    headers: {
                        Authorization: token,
                    },
                }
            );

            toast.success(res.data.message);

            setFormData({

                assetName: "",
                base: "",
                quantity: "",
                assignedTo: "",
                purpose: "",

            });

        } catch (error) {

            console.log(error);

            toast.error("Assignment Failed");

        }
    };

    return (

        <div className="min-h-screen bg-[#0a192f] flex justify-center items-center p-6">

            <div className="w-full max-w-4xl bg-[#1e293b] p-6 md:p-10 rounded-3xl shadow-2xl border border-gray-700">

                <h1 className="text-3xl md:text-5xl font-bold text-center text-green-500 mb-3">

                    Assignment Command Center

                </h1>

                <p className="text-center text-gray-400 text-lg mb-10">

                    Assign military assets for missions and operations

                </p>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                >

                    <input
                        type="text"
                        name="assetName"
                        placeholder="Asset Name"
                        value={formData.assetName}
                        onChange={handleChange}
                        className="w-full p-5 rounded-xl bg-[#334155] border border-gray-600 text-white outline-none"
                    />

                    <input
                        type="text"
                        name="base"
                        placeholder="Base"
                        value={formData.base}
                        onChange={handleChange}
                        className="w-full p-5 rounded-xl bg-[#334155] border border-gray-600 text-white outline-none"
                    />

                    <input
                        type="number"
                        name="quantity"
                        placeholder="Quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        className="w-full p-5 rounded-xl bg-[#334155] border border-gray-600 text-white outline-none"
                    />

                    <input
                        type="text"
                        name="assignedTo"
                        placeholder="Assigned To"
                        value={formData.assignedTo}
                        onChange={handleChange}
                        className="w-full p-5 rounded-xl bg-[#334155] border border-gray-600 text-white outline-none"
                    />

                    <input
                        type="text"
                        name="purpose"
                        placeholder="Mission Purpose"
                        value={formData.purpose}
                        onChange={handleChange}
                        className="w-full p-5 rounded-xl bg-[#334155] border border-gray-600 text-white outline-none"
                    />

                    <button
                        type="submit"
                        className="w-full bg-green-600 hover:bg-green-700 transition duration-300 p-5 rounded-xl text-xl font-bold"
                    >

                        Assign Asset

                    </button>

                </form>

            </div>

        </div>
    );
}

export default Assignments;