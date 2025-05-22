import React, { useState } from 'react';
import ShowGardenTip from './ShowGardenTip';
import { useLoaderData } from 'react-router';

const BrowseTips = () => {
    const initalgradenTipData = useLoaderData();
   
    const [gradenTipData , setgradenTipData] = useState(initalgradenTipData);
    return (
        <div>
            <h1 className='text-6xl'>Browse Tips</h1>

         
                  <div>
                {
                   gradenTipData.map(  graden => <ShowGardenTip key={ graden._id} gradenTipData = {gradenTipData} setgradenTipData = {setgradenTipData}   graden ={ graden}></ShowGardenTip>) 
                }
            </div>
          
        </div>
    );
};

export default BrowseTips;