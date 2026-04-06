import { Link } from "react-router-dom";

const Error = () => {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-5xl font-black text-red-500 mb-6">404 Alert!!</h1>
                <h1 className="text-5xl font-black text-white mb-6">Page Not Found</h1>
                <h1 className="text-3xl font-black text-white mb-10">
                    Oops! Looks Like You Ran Into A Problem <span className="text-red-500">!!</span>
                </h1>
                <Link to='/'>
                    <button className="btn bg-cyan-400 text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400">
                        Go Back To Home
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default Error;
