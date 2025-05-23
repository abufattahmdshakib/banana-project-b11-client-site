import React, { useContext } from 'react';
import Swal from 'sweetalert2';
import { AuthContext } from "../../pages/Provider/AuthProvider";
import { useNavigate } from 'react-router';
import { Helmet } from 'react-helmet-async';

const AddShare = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleShareGardenTip = async (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const newGardenTip = Object.fromEntries(formData.entries());

        const response = await fetch('https://banana-server-side.vercel.app/GardenTip', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newGardenTip)
        });

        const data = await response.json();
        form.reset();
        Swal.fire({
            position: "top-center",
            icon: "success",
            title: "Garden Tip added successfully!",
            showConfirmButton: false,
            timer: 1500
        });
        navigate("/BrowseTips")
    };

    return (
        <div className='lg:w-10/12 bg-green-100 mx-auto lg:p-5 rounded-xl px-2'>
            <Helmet>
                <title>Banana | Share a Garden Tip</title>
            </Helmet>
            <form onSubmit={handleShareGardenTip}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>

                    {/* ✅ User Name (Read-Only) */}
                    <div>
                        <label className="block mb-1 text-green-800 font-medium">Name</label>
                        <input
                            type="text"
                            name="userName"
                            value={user?.displayName || ''}
                            readOnly
                            className="input input-bordered w-full bg-gray-200 text-green-800"
                        />
                    </div>

                    {/* ✅ Email (Read-Only) */}
                    <div>
                        <label className="block mb-1 text-green-800 font-medium">Email</label>
                        <input
                            type="email"
                            name="userEmail"
                            value={user?.email || ''}
                            readOnly
                            className="input input-bordered w-full bg-gray-200 text-green-800"
                        />
                    </div>

                    {/* ✅ Garden Tip Title */}
                    <div>
                        <label className="block mb-1 text-green-800 font-medium">Garden Tip Title</label>
                        <input
                            type="text"
                            name="name"
                            required
                            className="input input-bordered w-full text-green-800"
                        />
                    </div>

                    {/* ✍️ Other fields */}
                    <div>
                        <label className="block mb-1 text-green-800 font-medium">Plant Type</label>
                        <input type="text" name="plantType" required className="input input-bordered w-full text-green-800" />
                    </div>

                    <div>
                        <label className="block mb-1 text-green-800 font-medium">Difficulty</label>
                        <select name="difficulty" required className="select select-bordered w-full text-green-800">
                            <option value="">Select Difficulty</option>
                            <option>Easy</option>
                            <option>Medium</option>
                            <option>Hard</option>
                        </select>
                    </div>

                    <div>
                        <label className="block mb-1 text-green-800 font-medium">Category</label>
                        <select name="category" required className="select select-bordered w-full text-green-800">
                            <option value="">Select Category</option>
                            <option>Composting</option>
                            <option>Plant Care</option>
                            <option>Vertical Gardening</option>
                        </select>
                    </div>

                    <div>
                        <label className="block mb-1 text-green-800 font-medium">Availability</label>
                        <select name="availability" required className="select select-bordered w-full text-green-800">
                            <option value="">Select Availability</option>
                            <option value={'Public'}>Public</option>
                            <option value={'Private'}>Private</option>
                        </select>
                    </div>

                    <div>
                        <label className="block mb-1 text-green-800 font-medium">Description</label>
                        <textarea name="description" required className="textarea textarea-bordered w-full text-green-800" />
                    </div>

                    <div>
                        <label className="block mb-1 text-green-800 font-medium">Image URL</label>
                        <input type="text" name="imageUrl" required className="input input-bordered w-full text-green-800" />
                    </div>

                </div>

                <input
                    type="submit"
                    className="mt-6 btn w-full bg-green-700 text-white hover:bg-green-800"
                    value="Add Garden Tip"
                />
            </form>
        </div>
    );
};

export default AddShare;
