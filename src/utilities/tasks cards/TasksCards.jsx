import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

const difficultyColor = (difficulty) => {
    if (difficulty === 'Easy') return 'text-green-400';
    if (difficulty === 'Medium') return 'text-yellow-400';
    if (difficulty === 'Hard') return 'text-red-400';
    return 'text-white';
};

const TasksCards = ({ task }) => {
    const { id, name, duration, sets, type, difficulty, description, Exp } = task;

    return (
        <div className="card w-full bg-base-100 shadow-xl">
            <div className="card-body">
                <div className="flex flex-col gap-3">
                    <h2 className="card-title text-xl">{name}</h2>
                    <hr />
                    <div className="font-semibold space-y-1 text-sm">
                        <p>
                            Difficulty:{' '}
                            <span className={difficultyColor(difficulty)}>{difficulty}</span>
                        </p>
                        <p>Experience: <span className="text-cyan-600">{Exp} XP</span></p>
                        <p>Type: {type}</p>
                        <p>Sets: {sets}</p>
                        <p>Duration: {duration}</p>
                    </div>
                    <hr />
                    <p className="text-sm line-clamp-2">{description}</p>
                </div>
                <div className="card-actions justify-end mt-2">
                    <Link to={`/task/${id}`}>
                        <button className="btn bg-cyan-400 text-base border-2 border-cyan-400 hover:bg-white hover:border-cyan-400 hover:text-cyan-400">
                            Details
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default TasksCards;

TasksCards.propTypes = {
    task: PropTypes.object,
};
