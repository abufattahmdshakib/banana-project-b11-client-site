import React, { useState } from "react";
import { AiTwotoneDelete } from "react-icons/ai";
import { BsEye } from "react-icons/bs";
import { CiEdit } from "react-icons/ci";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

const ShowGardenTip = ({
    graden,
    gradenTipData,
    setgradenTipData,
    hasEdit = false,
    hasDelete = false,
}) => {
    const [loadingLike, setLoadingLike] = useState(false);

    if (!graden) return null;

    const { _id, imageUrl, name, category, totalLiked = 0 } = graden;

    const handleDelete = (_id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!",
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    const res = await fetch(`https://banana-server-side.vercel.app/GardenTip/${_id}`, {
                        method: "DELETE",
                    });
                    const data = await res.json();
                    if (data.deletedCount > 0) {
                        Swal.fire("Deleted!", "Your Garden Tip has been deleted.", "success");
                        const remainingCard = gradenTipData.filter((card) => card._id !== _id);
                        setgradenTipData(remainingCard);
                    } else {
                        Swal.fire("Error", "Tip not deleted from database.", "error");
                    }
                } catch (error) {
                    Swal.fire("Error", error.message, "error");
                }
            }
        });
    };

    const handleLike = async () => {
        if (loadingLike) return;
        setLoadingLike(true);

        try {
            const res = await fetch(`https://banana-server-side.vercel.app/GardenTip/like/${_id}`, {
                method: "PATCH",
            });
            const data = await res.json();

            if (data.success && data.updatedTip) {
                const updatedTips = gradenTipData.map((tip) =>
                    tip._id === _id ? data.updatedTip : tip
                );
                setgradenTipData(updatedTips);
                Swal.fire({
                    icon: "success",
                    title: "Liked!",
                    text: "You liked the tip successfully.",
                    timer: 1500,
                    showConfirmButton: false,
                });
            } else {
                Swal.fire("Error", "Failed to update like count", "error");
            }
        } catch (error) {
            Swal.fire("Error", "Network error while liking tip", "error");
        } finally {
            setLoadingLike(false);
        }
    };

    return (
        <div>
            <div className="overflow-x-hidden mb-4 lg:w-10/12 mx-auto">
                <table className="lg:table w-full">
                    <tbody>
                        <tr className="bg-green-200 hover:lg:bg-green-300 flex justify-between items-center">
                            <td>
                                <div className="flex items-center gap-3">
                                    <div className="avatar">
                                        <div className="mask rounded-md pl-2 h-26 w-26">
                                            <img src={imageUrl} alt="Garden Tip" />
                                        </div>
                                    </div>
                                </div>
                            </td>
                            <td className="text-green-800 mx-2 lg:mx-[0px] text-[14px] lg:w-72 lg:text-2xl font-bold">
                                {name}
                            </td>
                            <td className="text-green-900 mx-2 lg:mx-[0px] text-[12px] lg:text-lg lg:font-bold">
                                {category}
                            </td>

                            <td className="text-center">
                                <button
                                    onClick={handleLike}
                                    disabled={loadingLike}
                                    className="btn btn-success lg:text-2xl mr-2"
                                    title="Like this tip"
                                    style={{ cursor: loadingLike ? "not-allowed" : "pointer" }}
                                >
                                    👍
                                </button>
                                <span className="text-green-900 font-semibold">{totalLiked}</span>
                            </td>

                            <th>
                                <div className="pr-2 join join-vertical lg:grid">
                                    <Link to={`/BrowseTips/${_id}`}>
                                        <button className="btn join-item lg:text-2xl bg-green-700 text-white">
                                            <BsEye />
                                        </button>
                                    </Link>
                                    {hasEdit && (
                                        <Link to={`/UpdateGardenTip/${_id}`}>
                                            <button className="btn join-item lg:text-2xl bg-green-800 text-white">
                                                <CiEdit />
                                            </button>
                                        </Link>
                                    )}
                                    {hasDelete && (
                                        <button
                                            onClick={() => handleDelete(_id)}
                                            className="btn join-item bg-red-700 lg:text-2xl text-white"
                                        >
                                            <AiTwotoneDelete />
                                        </button>
                                    )}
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
