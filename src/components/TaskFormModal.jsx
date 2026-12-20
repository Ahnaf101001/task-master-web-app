import PropTypes from 'prop-types';
import { useGame } from '../context/contexts';
import { DIFFICULTIES, TASK_CATEGORIES, WORKOUT_CATEGORIES } from '../game/catalog';
import { Field } from './AuthForm';
import Modal from './Modal';

const TaskFormModal = ({ onClose, onCreated }) => {
    const { run } = useGame();

    const handleSubmit = (event) => {
        event.preventDefault();
        if (run('createTask', Object.fromEntries(new FormData(event.currentTarget)))) onCreated();
    };

    return (
        <Modal labelledBy="new-task" onClose={onClose}>
            <h2 id="new-task" className="heading mb-5 text-3xl">New task</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <Field label="Name" name="name" maxLength={80} required autoFocus placeholder="Evening stretch" />
                <div className="grid gap-4 sm:grid-cols-2">
                    <label>
                        <span className="label">Category</span>
                        <select name="category" className="field" defaultValue="Productivity">
                            <optgroup label="Tasks">{TASK_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</optgroup>
                            <optgroup label="Workouts">{WORKOUT_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</optgroup>
                        </select>
                    </label>
                    <Field label="Duration (optional)" name="duration" maxLength={40} placeholder="20 minutes" />
                </div>
                <label className="block">
                    <span className="label">Difficulty</span>
                    <select name="difficulty" className="field" defaultValue="Easy">
                        {Object.entries(DIFFICULTIES).map(([name, reward]) => (
                            <option key={name} value={name}>{name} (+{reward.xp} XP, +{reward.coins} coins)</option>
                        ))}
                    </select>
                </label>
                <label className="block">
                    <span className="label">Repeats</span>
                    <select name="repeat" className="field" defaultValue="daily">
                        <option value="daily">Every day</option>
                        <option value="once">Just once</option>
                    </select>
                </label>
                <div className="flex gap-3 pt-2">
                    <button type="button" className="btn btn-ghost flex-1" onClick={onClose}>Cancel</button>
                    <button type="submit" className="btn btn-primary flex-1">Add task</button>
                </div>
            </form>
        </Modal>
    );
};

TaskFormModal.propTypes = { onClose: PropTypes.func.isRequired, onCreated: PropTypes.func.isRequired };

export default TaskFormModal;
