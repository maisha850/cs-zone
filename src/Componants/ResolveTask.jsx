import React from 'react';
import { IoCheckmarkDoneCircle } from 'react-icons/io5';

import { MdDeleteSweep } from "react-icons/md";

const ResolveTask = ({resolve ,setResolve}) => {
    const handleDltBtn=(id)=>{

const filteredbtn=resolve.filter(res=>res.id!==id)
setResolve(filteredbtn)
    }
    return (
        <div>
        {
            resolve.map(res=><div className=' shadow-md p-4 mt-4 rounded-xl flex justify-between '>
               <div>
                 <h3 className='font-semibold md:text-lg text-xs' >{res.title}</h3>
                <button className='flex items-center font-medium text-gray-500 md:text-[16px] text-[10px]'><IoCheckmarkDoneCircle className='text-green-400' size={20}></IoCheckmarkDoneCircle> Completed</button>
               </div>
                <MdDeleteSweep onClick={()=>handleDltBtn(res.id)} size={20}></MdDeleteSweep>
            </div>)
        }
            
        </div>
    );
};

export default ResolveTask;