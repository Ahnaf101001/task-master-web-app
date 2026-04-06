import { useEffect, useState } from "react";
import TasksCards from "../tasks cards/TasksCards";

const TaskSection = () => {
    const [tasks, setTasks] = useState([]);
    const [dataLength, setDataLength] = useState(6);

    useEffect(() => {
        // BUG FIX: leading slash for public folder
        fetch('/tasks.json')
            .then(res => res.json())
            .then(data => setTasks(data))
            .catch(err => console.error("Failed to load tasks:", err));
    }, []);

    return (
        <div className="animate__animated animate__fadeIn">
            <div className="m-auto text-center flex flex-col gap-[32px] text-white mb-[50px]">
                <h1 className="text-5xl font-bold">Available Tasks</h1>
                {/* BUG FIX: was copy-pasted event/shop description */}
                <p className="text-xl max-w-3xl mx-auto">
                    Choose from a wide variety of fitness tasks — from low-impact walking to intense martial arts.
                    Complete tasks to earn experience points, level up, and unlock rewards.
                    Add tasks to your Dashboard to track your progress.
                </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-8 mt-[100px]">
                {tasks.slice(0, dataLength).map(task => (
                    <TasksCards key={task.id} task={task} />
                ))}
            </div>
            {dataLength < tasks.length && (
                <div className="text-center mt-[50px] mb-[50px]">
                    <button
                        onClick={() => setDataLength(tasks.length)}
                        className="btn text-xl border-cyan-400 hover:border-cyan-400 bg-cyan-400 hover:bg-white hover:text-cyan-400 text-white"
                    >
                        Show All Tasks
                    </button>
                </div>
            )}
        </div>
    );
};

export default TaskSection;
