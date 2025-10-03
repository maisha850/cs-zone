
import React from 'react';
import { FaXTwitter ,FaLinkedinIn,FaFacebookF} from "react-icons/fa6";


const Footer = () => {
    return (
        <div className='bg-black pt-20 pb-5 md:pl-0 pl-4'>
            <div className='flex md:flex-row md:gap-0 gap-8 flex-col justify-center'>
        <div className='mr-26'>
            <h3 className='font bold text-2xl text-white mb-2'>CS — Ticket System</h3>
            <p className='text-[#A1A1AA] w-[350px]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>

        </div>
        <div className='mr-26'>
            <h3 className='text-xl font-medium text-white mb-2'>Company</h3>
            <ul className='text-[#A1A1AA] list-none space-y-2'>
                <li>About us</li>
            <li>Our Mission</li>
            <li>Contact Saled</li>

            </ul>
        </div>
         <div className='mr-26'>
            <h3 className='text-xl font-medium text-white mb-2'>Services</h3>
            <ul className='text-[#A1A1AA] list-none space-y-2'>
                <li>Product & Services</li>
            <li>Customer Stories</li>
            <li>Download Apps</li>

            </ul>
        </div>
        <div className='mr-26'>
            <h3 className='text-xl font-medium text-white mb-2'>Inforamation</h3>
            <ul className='text-[#A1A1AA] list-none space-y-2'>
                <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Join us</li>
            </ul>
        </div>

        <div>
            <h3 className='text-xl font-medium text-white mb-2'>Social links</h3>
            <ul className='text-[#A1A1AA] list-none space-y-2 '>
                <li className='flex items-center gap-1'><FaXTwitter className='bg-white text-black rounded-full p-[2px]' /> @CS — Ticket System</li>
           <li className='flex items-center gap-1'><FaLinkedinIn className='bg-white text-black rounded-full p-[2px]' /> @CS — Ticket System</li>
         <li className='flex items-center gap-1'><FaFacebookF className='bg-white text-black rounded-full p-[2px]' /> @CS — Ticket System</li>
         
      
            </ul>
        </div>
      

            
        </div>
          <h3 className='text-[#A1A1AA] text-center mt-20 '>© 2025 CS — Ticket System. All rights reserved.</h3>
        </div>
    );
};

export default Footer;