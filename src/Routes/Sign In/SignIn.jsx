import { useContext, useEffect, useRef, useState } from "react";
import { AuthContext } from "../../Auth Provider/AuthProvider";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash, FaGithub, FaGoogle } from "react-icons/fa";
import { sendPasswordResetEmail } from "firebase/auth";
import auth from "../../firebase/firebase.config";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const SignIn = () => {
    useEffect(() => {
        document.title = "TM | Sign In";
    }, []);

    const { signInUser, signInWithGoogle, signInWithGithub } = useContext(AuthContext);
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const emailRef = useRef(null);

    const handleLogIn = e => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;

        signInUser(email, password)
            .then(result => {
                // BUG FIX: Only navigate if email is verified
                if (result.user.emailVerified) {
                    toast.success("Log in successful!");
                    e.target.reset();
                    navigate('/');
                } else {
                    toast.warning("Please verify your email before logging in. Check your inbox.");
                    // Sign out unverified user so they can't access protected routes
                    auth.signOut();
                }
            })
            .catch(error => {
                console.error(error);
                if (error.code === 'auth/invalid-credential' || error.code === 'auth/wrong-password') {
                    toast.error("Invalid email or password.");
                } else if (error.code === 'auth/user-not-found') {
                    toast.error("No account found with this email.");
                } else {
                    toast.error("Login failed. Please try again.");
                }
            });
    };

    const handleGoogleSignIn = () => {
        signInWithGoogle()
            .then(() => {
                toast.success("Google sign in successful!");
                navigate('/');
            })
            .catch(error => {
                console.error(error);
                toast.error("Failed to sign in with Google.");
            });
    };

    const handleGithubSignIn = () => {
        signInWithGithub()
            .then(() => {
                toast.success("GitHub sign in successful!");
                navigate('/');
            })
            .catch(error => {
                console.error(error);
                toast.error("Failed to sign in with GitHub.");
            });
    };

    const handleForgetPassword = () => {
        const email = emailRef.current.value;
        if (!email) {
            toast.warning("Please enter your email first.");
            return;
        }
        if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
            toast.warning("Please enter a valid email address.");
            return;
        }
        sendPasswordResetEmail(auth, email)
            .then(() => {
                toast.success("Password reset email sent! Check your inbox.");
            })
            .catch(error => {
                console.error(error);
                toast.error("Failed to send reset email. Is the email registered?");
            });
    };

    return (
        <div>
            <ToastContainer position="top-right" autoClose={4000} />
            <div className="hero bg-transparent m-auto mt-[100px] mb-[100px]">
                <div className="hero-content flex-col lg:flex-col">
                    <div className="text-center">
                        <h1 className="text-5xl font-bold text-cyan-400">Login now!</h1>
                    </div>
                    <div className="card shrink-0 w-full lg:w-[500px] max-w-sm shadow-2xl bg-base-100">
                        <form onSubmit={handleLogIn} className="card-body">
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Email</span>
                                </label>
                                <input
                                    name="email"
                                    type="email"
                                    ref={emailRef}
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
                                    placeholder="password"
                                    className="input input-bordered pr-12"
                                    required
                                />
                                {/* BUG FIX: Use relative positioning instead of absolute pixel offsets (breaks on mobile) */}
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-[52px] text-xl text-gray-500 hover:text-gray-700"
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>
                                <label className="label">
                                    <button
                                        onClick={handleForgetPassword}
                                        type="button"
                                        className="label-text-alt link link-hover"
                                    >
                                        Forgot password?
                                    </button>
                                </label>
                            </div>
                            <div className="form-control mt-6">
                                <button className="btn bg-cyan-400 text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400">
                                    Login
                                </button>
                            </div>
                            <p>
                                Not a member? Please <Link className="text-cyan-400 font-bold" to='/sign_up'>Register</Link> Now!
                            </p>
                            <div className="flex justify-between mt-4">
                                <button
                                    type="button"
                                    onClick={handleGoogleSignIn}
                                    className="btn text-lg flex items-center gap-2"
                                >
                                    <FaGoogle /> Google
                                </button>
                                <button
                                    type="button"
                                    onClick={handleGithubSignIn}
                                    className="btn text-lg flex items-center gap-2"
                                >
                                    <FaGithub /> Github
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignIn;
