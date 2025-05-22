import React from 'react';
import { AiTwotoneDelete } from 'react-icons/ai';
import { BsEye } from 'react-icons/bs';
import { CiEdit } from 'react-icons/ci';
import Swal from 'sweetalert2';

const ShowGardenTip = ({ graden, gradenTipData, setgradenTipData }) => {

    const {_id, imageUrl, name, category} = graden;
    const handleDelete = (_id) => {

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`http://localhost:5000/GardenTip/${_id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount > 0) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your Garden Tip has been deleted.",
                                icon: "success"
                            });
                            //remove the Garden card to display
                            const remainingCard = gradenTipData.filter(card => card._id !== _id);
                            setgradenTipData(remainingCard);
                        }
                    })


            }
        });
    };
    return (
        <div>
            <h1 className="text-4xl text-center font-bold text-green-800 mb-2">🌿 Shared Garden Tips</h1>
            <p className="text-green-700 text-center mb-6">
                Browse helpful gardening tips shared by our community! These ideas come from real gardeners with real experiences.
            </p>
            <div className="overflow-x-auto lg:w-10/12 mx-auto">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr className='font-bold text-xl text-green-800'>
                            <th>Photo</th>
                            <th>Name</th>
                            <th>category</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* row 1 */}
                        <tr className='bg-green-200'>
                            <td>
                                <div className="flex items-center gap-3">
                                    <div className="avatar">
                                        <div className="mask mask-squircle h-12 w-12">
                                            <img
                                                src={imageUrl}
                                                alt="Avatar Tailwind CSS Component" />
                                        </div>
                                    </div>
                                </div>
                            </td>
                            <td className='text-green-800 text-xl font-bold'>
                                {name}
                            </td>
                            <td className='text-green-900 font-bold'>
                               {category}
                            </td>
                            <th>
                                <div className="join join-vertical">
                                    <button className="btn join-item text-2xl bg-green-700 text-white"><BsEye /></button>
                                    <button className="btn join-item text-2xl bg-green-800 text-white"><CiEdit /></button>
                                    <button onClick={() => handleDelete(_id)} className="btn join-item bg-red-700 text-2xl"><AiTwotoneDelete /></button>
                                </div>
                            </th>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ShowGardenTip;