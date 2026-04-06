import { useLoaderData, useParams } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { saveTaskToAdd } from "../../local storage/TaskStorage";
import { useEffect } from "react";

const TaskDetails = () => {
    const tasks = useLoaderData();
    const { id } = useParams();
    const idInt = parseInt(id);
    const task = tasks.find(task => task.id === idInt);

    // BUG FIX: task must be defined BEFORE useEffect that references it
    useEffect(() => {
        if (task) {
            document.title = `TM | ${task.name} Details`;
        } else {
            document.title = "TM | Task Details";
        }
    }, [task]);

    // BUG FIX: Handle case where task is not found
    if (!task) {
        return (
            <div className="text-center text-white text-2xl mt-20">
                <p>Task not found.</p>
            </div>
        );
    }

    const handleTaskBegin = () => {
        saveTaskToAdd(idInt);
        toast.success('Task added to your Dashboard!');
    };

    return (
        <div>
            <div className="glass p-[40px]">
                <div className="text-center mb-[100px]">
                    <h1 className="text-5xl font-bold text-cyan-400">Task Details</h1>
                </div>
                <div className="hero">
                    <div className="hero-content flex-col">
                        <div className='text-white flex flex-col gap-3 w-full max-w-2xl'>
                            <h2 className="text-5xl font-bold">{task.name}</h2>
                            <hr />
                            <div className="grid grid-cols-2 gap-2">
                                <p><span className="text-cyan-400 font-semibold">Difficulty:</span> {task.difficulty}</p>
                                <p><span className="text-cyan-400 font-semibold">Experience:</span> {task.Exp} XP</p>
                                <p><span className="text-cyan-400 font-semibold">Type:</span> {task.type}</p>
                                <p><span className="text-cyan-400 font-semibold">Duration:</span> {task.duration}</p>
                                <p><span className="text-cyan-400 font-semibold">Sets:</span> {task.sets}</p>
                            </div>
                            <hr />
                            <p><span className="text-cyan-400 font-semibold">Description:</span> {task.description}</p>
                        </div>
                    </div>
                </div>
                <div className="text-center mt-10">
                    <button
                        onClick={handleTaskBegin}
                        className="btn bg-cyan-400 text-xl border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400"
                    >
                        Add to Dashboard
                    </button>
                </div>
            </div>
            <ToastContainer position="top-right" autoClose={3000} />
        </div>
    );
};

export default TaskDetails;
