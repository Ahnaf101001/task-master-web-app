import { Link } from "react-router-dom";

const Banner = () => {
    return (
        <div className="carousel w-full max-w-[1660px] mx-auto mt-[60px] sm:mt-[100px] mb-[60px] sm:mb-[100px] overflow-hidden">
            <div id="slide1" className="carousel-item relative w-full">
                <div
                    className="hero lg:min-h-screen md:min-h-screen h-[450px] w-full bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: 'url(https://i.ibb.co.com/W4PfcMYD/city-sports.jpg)' }}
                >
                    <div className="hero-overlay bg-opacity-60"></div>
                    <div className="hero-content text-center text-neutral-content px-4">
                        <div className="max-w-md w-full">
                            <h1 className="mb-5 text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cyan-400 leading-tight">
                                Welcome Player to<br />Task Master
                            </h1>
                            <Link to='/sign_in'>
                                <button className="btn bg-cyan-400 text-lg sm:text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400 w-full">
                                    Log In
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="absolute flex justify-between transform -translate-y-1/2 left-2 sm:left-5 right-2 sm:right-5 top-1/2">
                    <a href="#slide4" className="btn btn-circle hover:bg-cyan-400">❮</a>
                    <a href="#slide2" className="btn btn-circle hover:bg-cyan-400">❯</a>
                </div>
            </div>

            <div id="slide2" className="carousel-item relative w-full">
                <div
                    className="hero lg:min-h-screen md:min-h-screen h-[450px] w-full bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: 'url(https://i.ibb.co.com/c9fk7XC/ninja.jpg)' }}
                >
                    <div className="hero-overlay bg-opacity-60"></div>
                    <div className="hero-content text-left text-neutral-content px-4">
                        <div className="max-w-md w-full">
                            <h1 className="mb-5 text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                                The <span className="text-cyan-400">NINJA</span> of the Spring event
                            </h1>
                            <p className="mb-5 text-lg sm:text-xl md:text-2xl lg:text-3xl text-white">From March 1st till March 31st</p>
                            <Link to='/events'>
                                <button className="btn bg-cyan-400 text-lg sm:text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400 w-full">
                                    Get Started
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="absolute flex justify-between transform -translate-y-1/2 left-2 sm:left-5 right-2 sm:right-5 top-1/2">
                    <a href="#slide1" className="btn btn-circle hover:bg-cyan-400">❮</a>
                    <a href="#slide3" className="btn btn-circle hover:bg-cyan-400">❯</a>
                </div>
            </div>

            <div id="slide3" className="carousel-item relative w-full">
                <div
                    className="hero lg:min-h-screen md:min-h-screen h-[450px] w-full bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: 'url(https://i.ibb.co.com/b9nhWPy/sneakers.jpg)' }}
                >
                    <div className="hero-overlay bg-opacity-60"></div>
                    <div className="hero-content text-left text-neutral-content px-4">
                        <div className="max-w-md w-full">
                            <h1 className="mb-5 text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                                Flat <br /><span className="text-cyan-400">30% OFF</span> on every sneaker
                            </h1>
                            <p className="mb-5 text-lg sm:text-xl md:text-2xl lg:text-3xl text-white">For this Ramadan</p>
                            <Link to='/shop'>
                                <button className="btn bg-cyan-400 text-lg sm:text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400 w-full">
                                    Order Now!
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="absolute flex justify-between transform -translate-y-1/2 left-2 sm:left-5 right-2 sm:right-5 top-1/2">
                    <a href="#slide2" className="btn btn-circle hover:bg-cyan-400">❮</a>
                    <a href="#slide4" className="btn btn-circle hover:bg-cyan-400">❯</a>
                </div>
            </div>

            <div id="slide4" className="carousel-item relative w-full">
                <div
                    className="hero lg:min-h-screen md:min-h-screen h-[450px] w-full bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: 'url(https://i.ibb.co.com/7NVFQn5Y/leader-board.jpg)' }}
                >
                    <div className="hero-overlay bg-opacity-60"></div>
                    <div className="hero-content text-left text-neutral-content px-4">
                        <div className="max-w-md w-full">
                            <h1 className="mb-5 text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                                Latest <br /><span className="text-cyan-400">Rankings!</span>
                            </h1>
                            <Link to='/leader_board'>
                                <button className="btn bg-cyan-400 text-lg sm:text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400 w-full">
                                    See More
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="absolute flex justify-between transform -translate-y-1/2 left-2 sm:left-5 right-2 sm:right-5 top-1/2">
                    <a href="#slide3" className="btn btn-circle hover:bg-cyan-400">❮</a>
                    <a href="#slide1" className="btn btn-circle hover:bg-cyan-400">❯</a>
                </div>
            </div>
        </div>
    );
};

export default Banner;