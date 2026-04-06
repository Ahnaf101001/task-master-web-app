import { Link } from "react-router-dom";
import Banner from "../../Shared/Banner/Banner";
import { useEffect } from "react";

const Home = () => {
    useEffect(() => {
        document.title = "TM | Home";
    }, []);

    return (
        <div>
            <Banner />

            {/* New Events */}
            <section className="mt-[100px] mb-[100px]">
                <div className="flex flex-col gap-[32px] mb-[50px]">
                    <h3 className="text-5xl text-white text-center">
                        New Events <span className="text-cyan-400">!</span>
                    </h3>
                    <p className="text-2xl text-white m-auto text-center">
                        For every season a new event is added regularly <br />
                        These events have their own goals to accomplish and objectives to complete <br />
                        By completing these one can earn themselves hefty rewards
                    </p>
                </div>
                <div className="hero h-full bg-transparent">
                    <div className="hero-content flex-col lg:flex-row">
                        <img
                            src="https://i.ibb.co.com/c9fk7XC/ninja.jpg"
                            className="max-w-sm rounded-lg shadow-2xl"
                            alt="Ninja Event"
                        />
                        <div className="flex flex-col gap-[16px]">
                            <h1 className="text-5xl font-bold text-white">
                                The <span className="text-cyan-400">NINJA</span> of the Spring
                            </h1>
                            <p className="py-6 text-xl text-white">
                                From March 1st till March 31st, for a whole month the event will go on. Various parkour activities will be given out to follow through. Exciting rewards and fun obstacles. Play as TEAM or go the path of a LONE WOLF.
                            </p>
                            <p className="text-xl text-white">For more details click the button below</p>
                            <Link to='/events'>
                                <button className="btn bg-cyan-400 text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400 w-[200px]">
                                    Get Started
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Shop */}
            <section className="mt-[100px] mb-[100px]">
                <div className="flex flex-col gap-[32px] mb-[50px]">
                    <h3 className="text-5xl text-white text-center">
                        Shop <span className="text-cyan-400"><i className='bx bxs-cart-alt'></i></span>
                    </h3>
                    <p className="text-2xl text-white m-auto text-center">
                        Almost every type of sports ware and equipment can be found here
                    </p>
                </div>
                <div className="hero h-full bg-transparent">
                    <div className="hero-content flex-col lg:flex-row-reverse">
                        <img
                            src="https://i.ibb.co.com/b9nhWPy/sneakers.jpg"
                            className="max-w-sm rounded-lg shadow-2xl"
                            alt="Sneakers"
                        />
                        <div className="flex flex-col gap-[16px]">
                            <h1 className="text-5xl font-bold text-white">
                                SNEAKERS ON SALE<span className="text-cyan-400">!</span>
                            </h1>
                            <p className="py-6 text-xl text-white">
                                For the whole of Ramadan flat 35% off on every sneaker. Various designs and variations. For every age and gender.
                            </p>
                            <p className="text-xl text-white">For more details click the button below</p>
                            <Link to='/shop'>
                                <button className="btn bg-cyan-400 text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400 w-[200px]">
                                    Order Now!
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Leader Board */}
            <section className="mt-[100px] mb-[100px]">
                <div className="flex flex-col gap-[32px] mb-[50px]">
                    <h3 className="text-5xl text-white text-center">
                        Leader - Board <span className="text-cyan-400"><i className='bx bxs-bar-chart-alt-2'></i></span>
                    </h3>
                    <p className="text-2xl text-white m-auto text-center w-full lg:w-[800px]">
                        Intricate and calculated Ranking System is provided
                    </p>
                </div>
                <div className="hero h-full bg-transparent">
                    <div className="hero-content flex-col lg:flex-row">
                        <img
                            src="https://i.ibb.co.com/7NVFQn5Y/leader-board.jpg"
                            className="max-w-sm rounded-lg shadow-2xl"
                            alt="Leaderboard"
                        />
                        <div className="flex flex-col gap-[16px]">
                            <h1 className="text-5xl font-bold text-white">
                                Leader <span className="text-cyan-400">-</span> Board
                            </h1>
                            <p className="py-6 text-xl text-white">
                                For the constant excitement and that little needed push, player competitiveness must be ensured. That is why the RANKING system or the Leader-Boards are detrimental for the sportsmanship and eagerness to surpass one another.
                            </p>
                            <p className="text-xl text-white">For more details click the button below</p>
                            <Link to='/leader_board'>
                                <button className="btn bg-cyan-400 text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400 w-[200px]">
                                    See More
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tasks */}
            <section className="mt-[100px] mb-[100px]">
                <div className="flex flex-col gap-[32px] mb-[50px]">
                    <h3 className="text-5xl text-white text-center">
                        Tasks <span className="text-cyan-400"><i className='bx bx-run'></i></span>
                    </h3>
                    <p className="text-2xl text-white m-auto text-center">
                        Various exciting and fun tasks and objectives!
                    </p>
                </div>
                <div className="hero h-full bg-transparent">
                    <div className="hero-content flex-col lg:flex-row-reverse">
                        <img
                            src="https://i.ibb.co.com/Fbq6Q5Mc/task.jpg"
                            className="max-w-sm rounded-lg shadow-2xl"
                            alt="Tasks"
                        />
                        <div className="flex flex-col gap-[16px]">
                            <h1 className="text-5xl font-bold text-white">
                                TASKS<span className="text-cyan-400">!</span>
                            </h1>
                            <p className="py-6 text-xl text-white">
                                To make the exercises more fun and attractive, various tasks are given to be completed. Upon completion of every successful task, rewards are given out. These rewards can be anything — a voucher or a completely free item on the shop. Players can buy things not only with money but also with their accumulated exp. points.
                            </p>
                            <p className="text-xl text-white">For more details click the button below</p>
                            <Link to='/tasks'>
                                <button className="btn bg-cyan-400 text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400 w-[200px]">
                                    To Tasks!
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
