import { useEffect } from "react";
import TaskSection from "../../utilities/tasks section/TasksSection";

const Tasks = () => {
    useEffect(() => {
        document.title = "TM | Tasks";
    }, []);

    return (
        <div>
            <TaskSection />
        </div>
    );
};

export default Tasks;
