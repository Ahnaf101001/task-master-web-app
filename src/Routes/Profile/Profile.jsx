import { useContext, useEffect } from "react";
import { AuthContext } from "../../Auth Provider/AuthProvider";
import { Link } from "react-router-dom";

const Profile = () => {
    useEffect(() => {
        document.title = "TM | Profile";
    }, []);

    const { user } = useContext(AuthContext);

    // BUG FIX: null safety — user might be null briefly
    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <span className="loading loading-bars loading-lg text-cyan-400"></span>
            </div>
        );
    }

    return (
        <div>
            <div className="hero bg-transparent m-auto mt-[100px]">
                <div className="hero-content flex-col">
                    <div className="text-center">
                        <h1 className="text-5xl font-bold text-cyan-400">User Profile</h1>
                    </div>
                    <div className="card shrink-0 w-full lg:w-[500px] max-w-sm shadow-2xl bg-base-100 mb-[50px]">
                        <div className="card-body">
                            <div className="m-auto">
                                <img
                                    className="h-[200px] w-[200px] rounded-full object-cover"
                                    src={user.photoURL || 'https://i.ibb.co.com/Q3hPF928/favicon-32x32.png'}
                                    alt="Profile"
                                />
                            </div>
                            <div className="form-control">
                                <label className="label"><span className="label-text">Name</span></label>
                                <input
                                    type="text"
                                    defaultValue={user.displayName || 'No name set'}
                                    readOnly
                                    className="input input-bordered"
                                />
                            </div>
                            <div className="form-control">
                                <label className="label"><span className="label-text">Photo URL</span></label>
                                <input
                                    type="url"
                                    defaultValue={user.photoURL || ''}
                                    readOnly
                                    className="input input-bordered"
                                />
                            </div>
                            <div className="form-control">
                                <label className="label"><span className="label-text">Email</span></label>
                                <input
                                    type="email"
                                    defaultValue={user.email || ''}
                                    readOnly
                                    className="input input-bordered"
                                />
                            </div>
                            <p className="mt-2">
                                Want to <Link to='/update_profile'><span className="text-cyan-400">Update Profile</span></Link>?
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
