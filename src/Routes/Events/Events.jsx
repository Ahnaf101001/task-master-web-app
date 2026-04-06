import { useEffect } from "react";
import EventsSection from "../../utilities/events section/EventsSection";

const Events = () => {
    useEffect(() => {
        document.title = "TM | Events";
    }, []);

    return (
        <div>
            <EventsSection />
        </div>
    );
};

export default Events;
