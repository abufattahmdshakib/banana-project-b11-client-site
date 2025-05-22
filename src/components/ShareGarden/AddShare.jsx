import React from 'react';

const AddShare = () => {
    return (
        <div className='lg:w-10/12 bg-green-100 mx-auto lg:p-5 rounded-xl px-2'>
            <form className=''>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    <div>
                        <label className="block mb-1 text-green-800 font-medium">Name</label>
                        <input type="text" name='name' required className="input input-bordered text-green-800 w-full" placeholder="Enter coffee name" />
                    </div>
                    <div>
                        <label className="block mb-1 text-green-800 font-medium">Plant Type</label>
                        <input type="text" name='plantType' required className="input text-green-800 input-bordered w-full" placeholder="Enter plant Type" />
                    </div>
                    <div>
                        <label className="block mb-1 text-green-800 font-medium">Difficulty</label>
                        <input type="text" name='difficulty' required className="input text-green-800 input-bordered w-full" placeholder="Enter Difficulty" />
                    </div>
                    <div>
                        <label className="block mb-1 text-green-800 font-medium">Description</label>
                        <input type="text" name='description' required className="input input-bordered text-green-800 w-full" placeholder="Enter Description" />
                    </div>
                    <div>
                        <label className="block mb-1 text-green-800 font-medium">Category</label>
                        <input type="text" name='category' required className="input text-green-800 input-bordered w-full" placeholder="Enter category" />
                    </div>
                    <div>
                        <label className="block mb-1 text-green-800 font-medium">Availability</label>
                        <input type="text" name='availability' required className="input text-green-800 input-bordered w-full" placeholder="Enter Availability" />
                    </div>
                </div>
                <div className="mt-6">
                    <label className="block mb-1 text-green-800 font-medium">Photo URL</label>
                    <input type="text" name='imageUrl' required className="input text-green-800 input-bordered w-full" placeholder="Enter photo URL" />
                </div>
                <input
                    type="submit"
                    className="mt-6 btn w-full bg-green-700 text-white hover:bg-green-800"
                    value="Add Coffee"
                />
            </form>
        </div>
    );
};

export default AddShare;