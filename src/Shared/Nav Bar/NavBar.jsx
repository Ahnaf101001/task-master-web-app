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

    const linkClass = ({ isActive }) =>
        `flex items-center gap-1 text-xl ${isActive ? "text-cyan-400" : "text-white"} hover:text-cyan-400`;

    const NavLinks = (
        <>
            <li>
                <NavLink to='/' className={linkClass}>
                    <GoHome /> Home
                </NavLink>
            </li>
            <li>
                <NavLink to='/events' className={linkClass}>
                    <FaCalendarDay /> Events
                </NavLink>
            </li>
            <li>
                <NavLink to='/shop' className={linkClass}>
                    <MdShoppingCart /> Shop
                </NavLink>
            </li>
            <li>
                <NavLink to='/tasks' className={linkClass}>
                    <FaRunning /> Tasks
                </NavLink>
            </li>
            {user && (
                <>
                    <li>
                        <NavLink to='/profile' className={linkClass}>
                            <ImProfile /> Profile
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to='/dash_board' className={linkClass}>
                            <MdDashboardCustomize /> Dashboard
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to='/orders' className={linkClass}>
                            <FaShoppingBasket /> Orders
                        </NavLink>
                    </li>
                </>
            )}
        </>
    );

    return (
        <div className="navbar bg-transparent mb-[60px] sm:mb-[100px]">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </div>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-gray-900 rounded-box w-52 gap-1">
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