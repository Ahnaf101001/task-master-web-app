import { useEffect, useState } from "react";
import Event from "../event cards/Event";

const EventsSection = () => {
    const [events, setEvents] = useState([]);
    const [dataLength, setDataLength] = useState(3);

    useEffect(() => {
        fetch('/events.json')
            .then(res => res.json())
            .then(data => setEvents(data))
            .catch(err => console.error("Failed to load events:", err));
    }, []);

    return (
        <div className="animate__animated animate__fadeIn">
            <div className="m-auto text-center flex flex-col gap-[32px] text-white mb-[50px]">
                <h1 className="text-5xl font-bold">Available Events</h1>
                {/* BUG FIX: was copy-pasted shop text, now correct event description */}
                <p className="text-xl max-w-3xl mx-auto">
                    Discover exciting seasonal events and competitions available to all players.
                    Complete event objectives and objectives to earn exclusive rewards, badges, and experience points.
                    New events are added every season — don&apos;t miss out!
                </p>
            </div>
            <div className="grid grid-cols-1 gap-[50px] mt-[100px]">
                {events.slice(0, dataLength).map(event => (
                    <Event key={event.id} event={event} />
                ))}
            </div>
            {dataLength < events.length && (
                <div className="text-center mt-[50px] mb-[50px]">
                    <button
                        onClick={() => setDataLength(events.length)}
                        className="btn text-xl border-cyan-400 hover:border-cyan-400 bg-cyan-400 hover:bg-white hover:text-cyan-400 text-white"
                    >
                        See All Events
                    </button>
                </div>
            )}
        </div>
    );
};

export default EventsSection;
