import { Link } from "react-router-dom";

const Banner = () => {
    return (
        <div className="carousel max-w-[1660px] mt-[100px] mb-[100px]">
            <div id="slide1" className="carousel-item relative w-full">
                <div className="hero min-h-screen" style={{ backgroundImage: 'url(https://i.ibb.co.com/W4PfcMYD/city-sports.jpg)' }}>
                    <div className="hero-overlay bg-opacity-60"></div>
                    <div className="hero-content text-center text-neutral-content">
                        <div className="max-w-md">
                            <h1 className="mb-5 text-7xl font-bold text-cyan-400">Welcome Player to<br />Task Master</h1>
                            <Link to='/sign_in'>
                                <button className="btn bg-cyan-400 text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400 w-full">
                                    Log In
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
                    <a href="#slide4" className="btn btn-circle hover:bg-cyan-400">❮</a>
                    <a href="#slide2" className="btn btn-circle hover:bg-cyan-400">❯</a>
                </div>
            </div>

            <div id="slide2" className="carousel-item relative w-full">
                <div className="hero min-h-screen" style={{ backgroundImage: 'url(https://i.ibb.co.com/c9fk7XC/ninja.jpg)' }}>
                    <div className="hero-overlay bg-opacity-60"></div>
                    <div className="hero-content text-left text-neutral-content">
                        <div className="max-w-md">
                            <h1 className="mb-5 text-7xl font-bold">The <span className="text-cyan-400">NINJA</span> of the Spring event</h1>
                            <p className="mb-5 text-3xl text-white">From March 1st till March 31st</p>
                            <Link to='/events'>
                                <button className="btn bg-cyan-400 text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400 w-full">
                                    Get Started
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
                    <a href="#slide1" className="btn btn-circle hover:bg-cyan-400">❮</a>
                    <a href="#slide3" className="btn btn-circle hover:bg-cyan-400">❯</a>
                </div>
            </div>

            <div id="slide3" className="carousel-item relative w-full">
                <div className="hero min-h-screen" style={{ backgroundImage: 'url(https://i.ibb.co.com/b9nhWPy/sneakers.jpg)' }}>
                    <div className="hero-overlay bg-opacity-60"></div>
                    <div className="hero-content text-left text-neutral-content">
                        <div className="max-w-md">
                            <h1 className="mb-5 text-7xl font-bold">Flat <br /><span className="text-cyan-400">30% OFF</span> on every sneaker</h1>
                            <p className="mb-5 text-3xl text-white">For this Ramadan</p>
                            <Link to='/shop'>
                                <button className="btn bg-cyan-400 text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400 w-full">
                                    Order Now!
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
                    <a href="#slide2" className="btn btn-circle hover:bg-cyan-400">❮</a>
                    <a href="#slide4" className="btn btn-circle hover:bg-cyan-400">❯</a>
                </div>
            </div>

            <div id="slide4" className="carousel-item relative w-full">
                <div className="hero min-h-screen" style={{ backgroundImage: 'url(https://i.ibb.co.com/7NVFQn5Y/leader-board.jpg)' }}>
                    <div className="hero-overlay bg-opacity-60"></div>
                    <div className="hero-content text-left text-neutral-content">
                        <div className="max-w-md">
                            <h1 className="mb-5 text-7xl font-bold">Latest <br /><span className="text-cyan-400">Rankings!</span></h1>
                            <Link to='/leader_board'>
                                <button className="btn bg-cyan-400 text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400 w-full">
                                    See More
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
                    <a href="#slide3" className="btn btn-circle hover:bg-cyan-400">❮</a>
                    <a href="#slide1" className="btn btn-circle hover:bg-cyan-400">❯</a>
                </div>
            </div>
        </div>
    );
};

export default Banner;
