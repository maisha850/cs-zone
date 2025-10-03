import React from 'react';
import vector1 from '../Image/vector1.png'
import vector2 from '../Image/vector2.png'



const Proogress = ({progress}) => {
    return (
        <div>
            
             <div className=' relative bg-linear-to-r from-purple-600 to-blue-800 text-center text-white md:px-50 py-20 rounded-xl '>
              <div className='bg-no-repeat inset-0 absolute  bg-[position:left_top]' style={{backgroundImage: `url(${vector1})`}} ></div>  
              <div className='bg-no-repeat inset-0 absolute bg-[position:right_top]' style={{backgroundImage: `url(${vector2})`}} ></div>  
            <h4 className='text-3xl font-semibold'>In progress</h4>
            <p className='text-3xl font-medium'>{progress.length}</p>
            </div>
            
        


            
        </div>
    );
};

export default Proogress;