import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import Swal from 'sweetalert2';

const UpdateGardenTip = () => {
    const navigate = useNavigate();
    const { _id, name, plantType, difficulty, description, category, availability, imageUrl } = useLoaderData();

    const handleUpdateGardenTip = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updateGardenTip = Object.fromEntries(formData.entries());

        fetch(`http://localhost:5000/GardenTip/${_id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updateGardenTip)
        })
            .then(res => res.json())
            .then(data => {
                if (data.modifiedCount > 0) {
                    Swal.fire({
                        position: "top-center",
                        icon: "success",
                        title: "Garden Tip updated successfully",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
            });
    };

    return (
        <div className='bg-green-100 my-16 px-6 md:px-24 py-10 rounded-xl max-w-4xl mx-auto'>
            <div className='text-center mb-8'>
                <h1 className='text-4xl md:text-6xl font-bold text-green-800 mb-3'>Update Garden Tip</h1>
            </div>
            <form onSubmit={handleUpdateGardenTip}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6 text-green-800'>
                    <div>
                        <label className="block mb-1 font-medium">Name</label>
                        <input type="text" name='name' defaultValue={name} required className="input input-bordered w-full text-green-800" placeholder="Enter Garden Tip name" />
                    </div>
                    <div>
                        <label className="block mb-1 font-medium">Plant Type</label>
                        <input type="text" name='plantType' defaultValue={plantType} required className="input input-bordered w-full text-green-800" placeholder="Enter Plant Type" />
                    </div>
                    <div>
                        <label className="block mb-1 font-medium">Difficulty</label>
                        <input type="text" name='difficulty' defaultValue={difficulty} required className="input input-bordered w-full text-green-800" placeholder="Enter Difficulty" />
                    </div>
                    <div>
                        <label className="block mb-1 font-medium">Description</label>
                        <input type="text" name='description' defaultValue={description} required className="input input-bordered w-full text-green-800" placeholder="Enter Description" />
                    </div>
                    <div>
                        <label className="block mb-1 font-medium">Category</label>
                        <input type="text" name='category' defaultValue={category} required className="input input-bordered w-full text-green-800" placeholder="Enter Category" />
                    </div>
                    <div>
                        <label className="block mb-1 font-medium">Availability</label>
                        <input type="text" name='availability' defaultValue={availability} required className="input input-bordered w-full text-green-800" placeholder="Enter Availability" />
                    </div>
                </div>
                <div className="mt-6 text-green-800">
                    <label className="block mb-1 font-medium">Photo URL</label>
                    <input type="text" name='imageUrl' defaultValue={imageUrl} required className="input input-bordered w-full text-green-800" placeholder="Enter photo URL" />
                </div>
                <input
                    type="submit"
                    className="mt-6 btn w-full bg-green-700 text-white hover:bg-green-800"
                    value="Update Garden Tip"
                />
            </form>
            <div className="mt-4 text-center">
                <button 
                    onClick={() => navigate(-1)} 
                    className="text-green-700 hover:underline hover:text-green-800"
                >
                    ← Go Back
                </button>
            </div>
        </div>
    );
};

export default UpdateGardenTip;
