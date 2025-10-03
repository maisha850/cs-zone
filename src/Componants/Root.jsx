
import Navbar from './Navbar';
import { Outlet } from 'react-router';
import Footer from './Tickets/Footer';


const Root = () => {
    return (
        <div>
            <Navbar></Navbar>
            <main className='w-11/12 mx-auto py-10 '>
                <Outlet></Outlet>
            </main>
            <Footer></Footer>
        </div>
    );
};

export default Root;