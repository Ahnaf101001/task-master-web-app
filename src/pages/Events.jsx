import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaRunning } from 'react-icons/fa';
import { CardSkeletons, EmptyState, LoadError, PageHeader, SmartImage } from '../components/ui';
import { useGame } from '../context/contexts';
import { useCatalog, usePageTitle } from '../lib/hooks';

const formatDate = (key) =>
    new Date(`${key}T00:00:00Z`).toLocaleDateString(undefined, { dateStyle: 'long', timeZone: 'UTC' });

const Events = () => {
    usePageTitle('Events');
    const { today } = useGame();
    const { status, data, retry } = useCatalog('events');

    let content;
    if (status === 'loading') content = <CardSkeletons count={3} className="h-96" />;
    else if (status === 'error') content = <LoadError what="events" onRetry={retry} />;
    else if (!data.length) content = <EmptyState title="No events yet" />;
    else {
        content = (
            <div className="card-grid">
                {[...data].sort((a, b) => b.date.localeCompare(a.date)).map((event) => (
                    <article key={event.id} className="card flex flex-col overflow-hidden">
                        <SmartImage src={event.imageURL} alt="" icon={FaRunning} className="h-48 w-full object-cover" />
                        <div className="flex flex-1 flex-col p-5">
                            <span className={`chip mb-3 self-start ${event.date >= today ? 'border-teal-400/40 text-teal-300' : ''}`}>
                                {event.date >= today ? 'Upcoming' : 'Ended'}
                            </span>
                            <h2 className="heading text-2xl">{event.eventName}</h2>
                            <ul className="my-4 space-y-1.5 text-sm text-slate-300">
                                <li className="flex items-center gap-2"><FaCalendarAlt aria-hidden="true" className="text-teal-300" /> {formatDate(event.date)}</li>
                                <li className="flex items-center gap-2"><FaClock aria-hidden="true" className="text-teal-300" /> {event.startTime} to {event.endTime}</li>
                                <li className="flex items-center gap-2"><FaMapMarkerAlt aria-hidden="true" className="text-teal-300" /> {event.location}</li>
                            </ul>
                            <p className="text-sm text-slate-400">{event.description}</p>
                        </div>
                    </article>
                ))}
            </div>
        );
    }

    return (
        <>
            <PageHeader title="Events" action={<Link to="/challenges" className="btn btn-primary">Open challenges</Link>}>
                Parkour and freestyle meets. For something to do today, take on a challenge.
            </PageHeader>
            {content}
        </>
    );
};

export default Events;
