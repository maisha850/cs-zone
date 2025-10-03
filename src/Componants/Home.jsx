
import { useLoaderData } from 'react-router';
import Tickets from './Tickets/Tickets';
import Proogress from './Status/Proogress';
import Resolve from './Status/Resolve';
import { useState } from 'react';
import TAsk from '../TAsk';
import ResolveTask from './ResolveTask';
import { toast, ToastContainer } from 'react-toastify';



const Home = () => {
    const csPromise=useLoaderData()
    const[progress, setProgress]=useState([])
    const [resolve, setResolve]=useState([])
    const[ticket, setTicket]=useState(csPromise)
    
    const handleProgress=(card)=>{
      toast.success('In progress')
      setProgress([...progress, card])
    }
  
    
    
    return (
    
           <div>
           <div className='flex md:flex-row flex-col justify-center gap-10'>
             <Proogress progress={progress}></Proogress>
            <Resolve resolve={resolve}></Resolve>
           </div>
<div className='grid grid-cols-3 gap-12 mt-10'>
              <div className='col-span-2'>
               <h3 className='text-3xl font-semibold mb-4'>Customers Tickets</h3>
        
       <div className='grid md:grid-cols-2 grid-cols-1  gap-6'>
        
        
         {
            ticket.map(tickets=><Tickets key={tickets.id} tickets={tickets} handleProgress={handleProgress}></Tickets>)
        }
       </div>
            </div>
       <div className='col-span-1'>
          <h3 className='text-3xl font-semibold mb-4'>Task Status</h3>
          {
            progress.map(task=><TAsk key={task.id} task={task} ticket={ticket} setTicket={setTicket} resolve={resolve} progress={progress} setProgress={setProgress} setResolve={setResolve}></TAsk>)
          }
          <ResolveTask resolve={resolve} setResolve={setResolve}></ResolveTask>


       </div>
</div>
<ToastContainer></ToastContainer>
           </div>
       
            
    
    );
};

export default Home;