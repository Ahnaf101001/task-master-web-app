import { FaCalendarDay, FaRunning, FaShoppingBasket } from "react-icons/fa";
import { GoHome } from "react-icons/go";
import { Link, NavLink } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../Auth Provider/AuthProvider";
import { MdDashboardCustomize, MdShoppingCart } from "react-icons/md";
import { ImProfile } from "react-icons/im";

const NavBar = () => {
    const { user, logOut } = useContext(AuthContext);

    const handleLogOut = () => {
        logOut().catch(error => console.error(error));
    };

    const NavLinks = (
        <>
            <NavLink to='/'>
                <li className="text-xl text-white decoration-none hover:text-cyan-400 flex items-center gap-1">
                    <a className="flex items-center gap-1"><GoHome /> Home</a>
                </li>
            </NavLink>
            <NavLink to='/events'>
                <li className="text-xl text-white decoration-none hover:text-cyan-400">
                    <a className="flex items-center gap-1"><FaCalendarDay /> Events</a>
                </li>
            </NavLink>
            <NavLink to='/shop'>
                <li className="text-xl text-white decoration-none hover:text-cyan-400">
                    <a className="flex items-center gap-1"><MdShoppingCart /> Shop</a>
                </li>
            </NavLink>
            <NavLink to='/tasks'>
                <li className="text-xl text-white decoration-none hover:text-cyan-400">
                    <a className="flex items-center gap-1"><FaRunning /> Tasks</a>
                </li>
            </NavLink>
            {user && (
                <>
                    <NavLink to='/profile'>
                        <li className="text-xl text-white decoration-none hover:text-cyan-400">
                            <a className="flex items-center gap-1"><ImProfile /> Profile</a>
                        </li>
                    </NavLink>
                    <NavLink to='/dash_board'>
                        <li className="text-xl text-white decoration-none hover:text-cyan-400">
                            <a className="flex items-center gap-1"><MdDashboardCustomize /> Dashboard</a>
                        </li>
                    </NavLink>
                    <NavLink to='/orders'>
                        <li className="text-xl text-white decoration-none hover:text-cyan-400">
                            <a className="flex items-center gap-1"><FaShoppingBasket /> Orders</a>
                        </li>
                    </NavLink>
                </>
            )}
        </>
    );

    return (
        <div className="navbar bg-transparent mb-[100px]">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </div>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
                        {NavLinks}
                    </ul>
                </div>
                <div className="flex items-center gap-4">
                    <img
                        className="h-[40px]"
                        src="https://i.ibb.co.com/Q3hPF928/favicon-32x32.png"
                        alt="Task Master Logo"
                    />
                    <span className="text-3xl font-bold text-white">
                        <span className="text-cyan-400">T</span>ask <span className="text-cyan-400">M</span>aster
                    </span>
                </div>
            </div>

            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-1">
                    {NavLinks}
                </ul>
            </div>

            <div className="navbar-end flex gap-3">
                {user ? (
                    <>
                        <div
                            tabIndex={0}
                            role="button"
                            className="tooltip tooltip-bottom avatar"
                            data-tip={user.displayName || user.email}
                        >
                            <div className="w-10 rounded-full">
                                <img
                                    alt="User avatar"
                                    src={user.photoURL || 'https://i.ibb.co.com/Q3hPF928/favicon-32x32.png'}
                                />
                            </div>
                        </div>
                        <button
                            onClick={handleLogOut}
                            className="btn bg-cyan-400 text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400"
                        >
                            Log Out
                        </button>
                    </>
                ) : (
                    <Link to='/sign_in'>
                        <button className="btn bg-cyan-400 text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400">
                            Login
                        </button>
                    </Link>
                )}
            </div>
        </div>
    );
};

export default NavBar;
