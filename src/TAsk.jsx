import React from 'react';
import { toast } from 'react-toastify';

const TAsk = ({task,resolve, setResolve,progress, setProgress,ticket, setTicket}) => {
    const handleResolve=(card)=>{
        toast.success('Completed')

        const filteredData=progress.filter(item=>item.id!==card.id)
        const filtereTicket=ticket.filter(item=>item.id!==card.id)
        setTicket(filtereTicket)
        setProgress(filteredData)
        setResolve([...resolve,card])
    }
    
    return (
       <div>
         <div className=' shadow-xl p-4 mt-4 rounded-xl text-center'>
            <h3 className='font-semibold text-lg'>{task.title}</h3>
            <button onClick={()=>handleResolve(task)} className='btn text-white btn-wide md:btn-sm btn-xs mt-2 bg-green-500'>Completed</button>
          
        </div>
        
       </div>
    );
};

export default TAsk;