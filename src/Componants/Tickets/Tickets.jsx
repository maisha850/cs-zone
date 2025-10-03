

import { CiCalendarDate } from 'react-icons/ci';
import { RiCheckboxBlankCircleFill } from 'react-icons/ri';



const Tickets = ({tickets,handleProgress}) => {

    
     const{title, description, customer, priority, status, createdAt ,id}=tickets
    return (
        <div onClick={()=>handleProgress(tickets)} className='shadow-xl  rounded-lg p-4'>
            <div className='flex justify-between'>
                <h3 className='font-medium text-lg'>{title}</h3>
            <button className={`btn btn-sm rounded-2xl ${status==='Open'? 'bg-green-200 text-green-600': 'bg-yellow-200 text-yellow-600'}`}><RiCheckboxBlankCircleFill />
 {status}</button>
            </div>
            <p className='text-[#627382]'>{description}</p>
           <div className='flex justify-between md:flex-row flex-col mt-4'>
             <div className='flex gap-2'>
                <p className='text-[#627382]'>#{id}</p>
                <h3 className={`uppercase ${priority==="High"? 'text-red-500':priority==="Medium"? 'text-yellow-500':'text-green-500' }`}>{priority}</h3>

            </div>
            <div className='flex gap-2 md:justify-end justify-between '>
                <h3 className='text-[#627382] md:text-[16px] text-sm'>{customer}</h3>
                <p className='text-[#627382] flex items-center gap-1 md:text-[16px] text-xs'><CiCalendarDate /> {createdAt}</p>

            </div>
           </div>
            
        </div>
    )
};

export default Tickets;