import React from 'react';
import vector1 from '../Image/vector1.png'
import vector2 from '../Image/vector2.png'

const Resolve = ({resolve}) => {
    console.log(resolve)
    return (
        <div>

             <div className='relative bg-linear-to-r from-[#54CF68] to-[#00827A] text-center text-white md:px-50 py-20 rounded-xl '>
                <div className='absolute inset-0 bg-no-repeat bg-[position:left_top]' style={{backgroundImage: `url(${vector1})`}} ></div>
                <div className='absolute inset-0 bg-no-repeat bg-[position:right_top]' style={{backgroundImage: `url(${vector2})`}} ></div>
            <h4 className='text-3xl font-semibold'>Resolved</h4>
            <p className='text-3xl font-medium'>{resolve.length}</p>
             </div>
        </div>
    );
};

export default Resolve;