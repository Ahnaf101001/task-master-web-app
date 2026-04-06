import { useContext, useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router-dom";
import { getStoredTaskToAdd } from "../../local storage/TaskStorage";
import { AuthContext } from "../../Auth Provider/AuthProvider";
import { saveLevelExpData, getLevelExpData } from "../../local storage/LevelExpStorage";
import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const colors = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', 'red', 'pink'];

const DashBoard = () => {
    const [experienceData, setExperienceData] = useState([]);
    const [beganTasks, setBeganTasks] = useState([]);
    const [experience, setExperience] = useState(0);
    const [level, setLevel] = useState(1);

    useEffect(() => {
        document.title = "TM | Dashboard";
    }, []);

    const { user } = useContext(AuthContext);
    const tasks = useLoaderData();

    // BUG FIX 1: Load level/exp data on mount
    useEffect(() => {
        const { level: storedLevel, experience: storedExperience } = getLevelExpData();
        setLevel(storedLevel);
        setExperience(storedExperience);
    }, []);

    // BUG FIX 2: tasks must be available before using it; dependency array was INSIDE forEach (syntax error)
    // Also tasks variable was used before defined in original code
    useEffect(() => {
        if (!tasks || tasks.length === 0) return;

        const storedTaskIds = getStoredTaskToAdd();

        // Build began tasks list
        const tasksBegan = [];
        storedTaskIds.forEach(id => {
            const task = tasks.find(task => task.id === id);
            if (task) tasksBegan.push(task);
        });
        setBeganTasks(tasksBegan);

        // Build experience chart data grouped by duration
        const intervals = {};
        storedTaskIds.forEach(id => {
            const task = tasks.find(task => task.id === id);
            if (task && task.duration) {
                intervals[task.duration] = (intervals[task.duration] || 0) + task.Exp;
            }
        });
        const data = Object.entries(intervals).map(([name, uv]) => ({ name, uv }));
        setExperienceData(data);
    }, [tasks]); // BUG FIX 3: proper dependency array placement

    const handleTaskFinish = (taskExp) => {
        const newExperience = experience + taskExp;
        let newLevel = level;
        let finalExp = newExperience;

        if (newExperience >= 1000) {
            newLevel = level + 1;
            finalExp = newExperience - 1000;
        }

        setLevel(newLevel);
        setExperience(finalExp);
        saveLevelExpData(newLevel, finalExp);
    };

    return (
        <div className="grid lg:grid-cols-4 gap-4 pb-10">
            {/* Profile section */}
            <section className="col-span-1">
                <div className="hero bg-transparent m-auto mt-[100px]">
                    <div className="hero-content flex-col lg:flex-col">
                        <div className="text-center">
                            <h1 className="text-5xl font-bold text-cyan-400">User Profile</h1>
                        </div>
                        <div className="card shrink-0 w-full lg:w-[500px] max-w-sm shadow-2xl bg-base-100 mb-[50px]">
                            <form className="card-body">
                                <div className="m-auto">
                                    <img
                                        className="h-[200px] w-[200px] rounded-full object-cover"
                                        src={user?.photoURL || 'https://i.ibb.co.com/Q3hPF928/favicon-32x32.png'}
                                        alt="Profile"
                                    />
                                </div>
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Name</span>
                                    </label>
                                    <input
                                        type="text"
                                        defaultValue={user?.displayName || ''}
                                        readOnly
                                        className="input input-bordered"
                                    />
                                </div>
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Email</span>
                                    </label>
                                    <input
                                        type="email"
                                        defaultValue={user?.email || ''}
                                        readOnly
                                        className="input input-bordered"
                                    />
                                </div>
                                <p>Want to <Link to='/update_profile'><span className="text-cyan-400">Update Profile</span></Link>?</p>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main section */}
            <section className="col-span-3 flex flex-col gap-[60px] mt-[100px]">
                {/* Level and XP */}
                <section className="flex justify-around px-4 lg:px-[100px]">
                    <h1 className="text-cyan-400 text-3xl">Level: <span>{level}</span></h1>
                    <h1 className="text-cyan-400 text-3xl">Experience: <span>{experience}</span>/1000</h1>
                </section>

                {/* Progress bar */}
                <section className="px-4 lg:px-[100px]">
                    <div className="w-full bg-gray-700 rounded-full h-4">
                        <div
                            className="bg-cyan-400 h-4 rounded-full transition-all duration-500"
                            style={{ width: `${(experience / 1000) * 100}%` }}
                        ></div>
                    </div>
                    <p className="text-white text-sm mt-1 text-right">{experience}/1000 XP to next level</p>
                </section>

                {/* Chart */}
                <section>
                    {experienceData.length > 0 ? (
                        <div>
                            <h2 className="text-cyan-400 text-2xl text-center mb-4">XP Gained by Exercise Duration</h2>
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart
                                    data={experienceData}
                                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                                    <XAxis dataKey="name" stroke="#fff" />
                                    <YAxis stroke="#fff" />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #06b6d4', color: '#fff' }}
                                    />
                                    <Bar dataKey="uv" fill="#8884d8" label={{ position: 'top', fill: '#fff' }}>
                                        {experienceData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <div className="text-center text-white text-xl py-10">
                            <p>No tasks started yet.</p>
                            <Link to="/tasks">
                                <button className="btn bg-cyan-400 text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400 mt-4">
                                    Browse Tasks
                                </button>
                            </Link>
                        </div>
                    )}
                </section>

                {/* Task section */}
                <section>
                    {beganTasks.length === 0 ? (
                        <div className="text-center text-white text-xl">
                            <p>You have no tasks in progress.</p>
                            <Link to="/tasks">
                                <button className="btn bg-cyan-400 text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400 mt-4">
                                    Add Tasks
                                </button>
                            </Link>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-[50px]">
                            {beganTasks.map(task => (
                                <div key={task.id}>
                                    <div className="hero glass">
                                        <div className="hero-content flex-col">
                                            <div className='text-white flex flex-col gap-3'>
                                                <h2 className="card-title text-5xl">{task.name}</h2>
                                                <hr />
                                                <div>
                                                    <p>Difficulty: {task.difficulty}</p>
                                                    <p>Experience: {task.Exp} XP</p>
                                                    <p>Type: {task.type}</p>
                                                    <p>Duration: {task.duration}</p>
                                                    <p>Sets: {task.sets}</p>
                                                </div>
                                                <hr />
                                                <p>Description: {task.description}</p>
                                                <hr />
                                                <button
                                                    className="btn w-[200px] m-auto bg-cyan-400 text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400"
                                                    onClick={() => handleTaskFinish(task.Exp)}
                                                >
                                                    Finished ✓
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </section>
        </div>
    );
};

export default DashBoard;
