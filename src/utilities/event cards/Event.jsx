import PropTypes from 'prop-types';
import 'animate.css';

const Event = ({ event }) => {
    const { type, eventName, location, date, startTime, endTime, imageURL, description } = event;

    return (
        <div className="hero min-h-[500px] glass">
            <div className="hero-content flex-col lg:flex-row justify-between gap-8">
                <img
                    src={imageURL}
                    className="max-w-sm rounded-lg shadow-2xl"
                    alt={eventName}
                />
                <div className='text-white flex flex-col gap-4 max-w-lg'>
                    <h1 className="text-5xl font-bold text-cyan-400">{eventName}</h1>
                    <div className="space-y-2">
                        <p className="text-xl"><span className="text-cyan-400 font-semibold">Type:</span> {type}</p>
                        <p className="text-xl"><span className="text-cyan-400 font-semibold">Location:</span> {location}</p>
                        <p className="text-xl"><span className="text-cyan-400 font-semibold">Date:</span> {date}</p>
                        <p className="text-xl">
                            <span className="text-cyan-400 font-semibold">Time:</span> {startTime} – {endTime}
                        </p>
                        <p className="text-xl"><span className="text-cyan-400 font-semibold">Description:</span> {description}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Event;

Event.propTypes = {
    event: PropTypes.object,
};
