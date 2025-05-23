import React from 'react';
import { AiTwotoneDelete } from 'react-icons/ai';
import { BsEye } from 'react-icons/bs';
import { CiEdit } from 'react-icons/ci';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const ShowGardenTip = ({
    graden, gradenTipData, setgradenTipData,
    hasEdit = false, hasDelete = false
}) => {
    const { _id, imageUrl, name, category } = graden;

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
                    method: 'DELETE',
                })
                    .then(res => {
                        if (!res.ok) {
                            throw new Error('Failed to delete tip');
                        }
                        return res.json();
                    })
                    .then(data => {
                        if (data.deletedCount > 0) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your Garden Tip has been deleted.",
                                icon: "success"
                            });

                            const remainingCard = gradenTipData.filter(card => card._id !== _id);
                            setgradenTipData(remainingCard);
                        } else {
                            Swal.fire("Error", "Tip not deleted from database.", "error");
                        }
                    })
                    .catch(error => {
                        Swal.fire("Error", error.message, "error");
                        console.error('Delete error:', error);
                    });
            }
        });
    };

    return (
        <div>
            <div className="overflow-x-hidden mb-4 lg:w-10/12 mx-auto">
                <table className=" lg:table">
                    <tbody>
                        <tr className='bg-green-200 hover:lg:bg-green-300 flex justify-between items-center'>
                            <td>
                                <div className="flex items-center gap-3">
                                    <div className="avatar">
                                        <div className="mask rounded-md pl-2 h-26 w-26">
                                            <img
                                                src={imageUrl}
                                                alt="Garden Tip"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </td>
                            <td className='text-green-800 mx-2 lg:mx-[0px] text-[14px] lg:w-72 lg:text-2xl font-bold'>{name}</td>
                            <td className='text-green-900 mx-2 lg:mx-[0px] text-[12px] lg:text-lg lg:font-bold'>{category}</td>
                            <th>
                                <div className=" pr-2 join join-vertical lg:grid">
                                    <Link to={`/BrowseTips/${_id}`}>
                                        <button className="btn join-item lg:text-2xl bg-green-700 text-white "><BsEye /></button>
                                    </Link>
                                    {
                                        hasEdit &&
                                        <Link to={`/UpdateGardenTip/${_id}`}>
                                            <button className="btn join-item lg:text-2xl bg-green-800 text-white"><CiEdit /></button>
                                        </Link>
                                    }
                                    {
                                        hasDelete &&
                                        <button onClick={() => handleDelete(_id)} className="btn join-item bg-red-700 lg:text-2xl text-white">
                                            <AiTwotoneDelete />
                                        </button>
                                    }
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
