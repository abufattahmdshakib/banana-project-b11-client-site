import React, { useContext } from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import { AuthContext } from '../../pages/Provider/AuthProvider';
import { Helmet } from 'react-helmet-async';

const UpdateGardenTip = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const {
        _id, name, plantType, difficulty, description,
        category, availability, imageUrl
    } = useLoaderData();

    const handleUpdateGardenTip = async (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updatedTip = Object.fromEntries(formData.entries());

        const response = await fetch(`https://banana-server-side.vercel.app/GardenTip/${_id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedTip)
        });

        const data = await response.json();
        if (data.modifiedCount > 0) {
            Swal.fire({
                position: "top-center",
                icon: "success",
                title: "Garden Tip updated successfully!",
                showConfirmButton: false,
                timer: 1500
            });
            navigate("/BrowseTips")
        }
    };

    return (
        <div className='lg:w-10/12 bg-green-100 mx-auto lg:p-5 rounded-xl px-2 my-12'>
            <Helmet>
                <title>Banana | Update Garden Tip</title>
            </Helmet>
            <form onSubmit={handleUpdateGardenTip}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>

                    {/* ✅ Name (Read-Only) */}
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

                    <div>
                        <label className="block mb-1 text-green-800 font-medium">Garden Tip Title</label>
                        <input
                            type="text"
                            name="name"
                            defaultValue={name}
                            required
                            className="input input-bordered w-full text-green-800"
                        />
                    </div>

                    <div>
                        <label className="block mb-1 text-green-800 font-medium">Plant Type</label>
                        <input
                            type="text"
                            name="plantType"
                            defaultValue={plantType}
                            required
                            className="input input-bordered w-full text-green-800"
                        />
                    </div>

                    <div>
                        <label className="block mb-1 text-green-800 font-medium">Difficulty</label>
                        <select name="difficulty" defaultValue={difficulty} required className="select select-bordered w-full text-green-800">
                            <option value="">Select Difficulty</option>
                            <option value={'Easy'}>Easy</option>
                            <option value={'Medium'}>Medium</option>
                            <option value={'Hard'}>Hard</option>
                        </select>
                    </div>

                    <div>
                        <label className="block mb-1 text-green-800 font-medium">Category</label>
                        <select name="category" defaultValue={category} required className="select select-bordered w-full text-green-800">
                            <option value="">Select Category</option>
                            <option value={'Composting'}>Composting</option>
                            <option value={'Plant Care'}>Plant Care</option>
                            <option value={'Vertical Gardening'}>Vertical Gardening</option>
                        </select>
                    </div>

                    <div>
                        <label className="block mb-1 text-green-800 font-medium">Availability</label>
                        <select name="availability" defaultValue={availability} required className="select select-bordered w-full text-green-800">
                            <option value="">Select Availability</option>
                            <option value={'Public'}>Public</option>
                            <option value={'Private'}>Private</option>
                        </select>
                    </div>

                    <div>
                        <label className="block mb-1 text-green-800 font-medium">Description</label>
                        <textarea
                            name="description"
                            defaultValue={description}
                            required
                            className="textarea textarea-bordered w-full text-green-800"
                        />
                    </div>

                    <div>
                        <label className="block mb-1 text-green-800 font-medium">Image URL</label>
                        <input
                            type="text"
                            name="imageUrl"
                            defaultValue={imageUrl}
                            required
                            className="input input-bordered w-full text-green-800"
                        />
                    </div>

                </div>

                <input
                    type="submit"
                    className="mt-6 btn w-full bg-green-700 text-white hover:bg-green-800"
                    value="Update Garden Tip"
                />
            </form>
        </div>
    );
};

export default UpdateGardenTip;
