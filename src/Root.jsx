import { Outlet } from "react-router-dom";
import NavBar from "./Shared/Nav Bar/NavBar";
import Footer from "./Shared/Footer/Footer";

// Using an online fallback background since local asset path may differ per build
// If you have a local background image, place it in src/assets/ and import it:
// import backGroundImage from './assets/Home-bg.jpg';
// Then use: backgroundImage: `url(${backGroundImage})`

const Root = () => {
    return (
        <div style={{
            backgroundColor: '#0a0a0a',
            backgroundImage: `
                radial-gradient(ellipse at 20% 50%, rgba(6, 182, 212, 0.08) 0%, transparent 60%),
                radial-gradient(ellipse at 80% 20%, rgba(6, 182, 212, 0.05) 0%, transparent 50%)
            `,
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            minHeight: '100vh',
            backgroundAttachment: 'fixed'
        }}>
            <div>
                <div className='max-w-[1660px] m-auto'>
                    <NavBar />
                    <Outlet />
                </div>
                <Footer />
            </div>
        </div>
    );
};

export default Root;
