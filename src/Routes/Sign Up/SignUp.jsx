import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Auth Provider/AuthProvider";
import { Link, useNavigate } from "react-router-dom";
import { sendEmailVerification, updateProfile } from "firebase/auth";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const SignUp = () => {
    useEffect(() => {
        document.title = "TM | Sign Up";
    }, []);

    const [showPassword, setShowPassword] = useState(false);
    const { createUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleRegister = e => {
        e.preventDefault();
        const name = e.target.name.value;
        const photoUrl = e.target.photoUrl.value;
        const email = e.target.email.value;
        const password = e.target.password.value;

        // Password validation
        if (!/(?=.*[a-z])(?=.*[A-Z]).{6,}/.test(password)) {
            toast.error("Password must have uppercase, lowercase and be at least 6 characters.");
            return;
        }

        createUser(email, password)
            .then(result => {
                // Update profile (name + photo)
                updateProfile(result.user, {
                    displayName: name,
                    photoURL: photoUrl
                }).catch(err => console.error("Profile update error:", err));

                // Send email verification
                sendEmailVerification(result.user)
                    .then(() => {
                        toast.success("Registration successful! Please check your email to verify your account.");
                    })
                    .catch(err => {
                        console.error("Email verification error:", err);
                        toast.success("Registration successful!");
                    });

                e.target.reset();

                // BUG FIX: Navigate to sign in so they can verify email first
                setTimeout(() => navigate('/sign_in'), 2000);
            })
            .catch(error => {
                console.error(error);
                if (error.code === 'auth/email-already-in-use') {
                    toast.error("This email is already registered. Please sign in.");
                } else if (error.code === 'auth/weak-password') {
                    toast.error("Password is too weak.");
                } else {
                    toast.error("Registration failed. Please try again.");
                }
            });
    };

    return (
        <div>
            <ToastContainer position="top-right" autoClose={4000} />
            <div className="hero bg-transparent m-auto mt-[50px] mb-[50px]">
                <div className="hero-content flex-col lg:flex-col">
                    <div className="text-center">
                        <h1 className="text-5xl font-bold text-cyan-400">Register now!</h1>
                    </div>
                    <div className="card shrink-0 w-full lg:w-[500px] max-w-sm shadow-2xl bg-base-100">
                        <form onSubmit={handleRegister} className="card-body">
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Name</span>
                                </label>
                                <input
                                    name="name"
                                    type="text"
                                    placeholder="Your full name"
                                    className="input input-bordered"
                                    required
                                />
                            </div>
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Photo URL</span>
                                </label>
                                <input
                                    name="photoUrl"
                                    type="url"
                                    placeholder="https://example.com/photo.jpg"
                                    className="input input-bordered"
                                    required
                                />
                            </div>
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Email</span>
                                </label>
                                <input
                                    name="email"
                                    type="email"
                                    placeholder="email@example.com"
                                    className="input input-bordered"
                                    required
                                />
                            </div>
                            <div className="form-control relative">
                                <label className="label">
                                    <span className="label-text">Password</span>
                                </label>
                                <input
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Min 6 chars, upper & lower case"
                                    className="input input-bordered pr-12"
                                    required
                                />
                                {/* BUG FIX: Relative positioning instead of hardcoded pixel offsets */}
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-[52px] text-xl text-gray-500 hover:text-gray-700"
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>
                            </div>
                            <div className="form-control mt-6">
                                <button className="btn bg-cyan-400 text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400">
                                    Register
                                </button>
                            </div>
                            <p>
                                Already registered? Please <Link className="text-cyan-400 font-bold" to='/sign_in'>Login</Link> Now!
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignUp;
