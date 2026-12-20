import ChallengeList from '../components/ChallengeList';
import { PageHeader } from '../components/ui';
import { useGame } from '../context/contexts';
import { getChallenges } from '../game/engine';
import { usePageTitle } from '../lib/hooks';

const Challenges = () => {
    usePageTitle('Challenges');
    const { state, today } = useGame();
    const { daily, weekly } = getChallenges(state, today);
    return (
        <>
            <PageHeader title="Challenges">Progress counts automatically. Claim rewards before each challenge resets.</PageHeader>
            <div className="grid gap-10 lg:grid-cols-2">
                <section aria-labelledby="daily">
                    <h2 id="daily" className="heading text-2xl">Daily</h2>
                    <p className="mb-4 mt-1 text-sm text-slate-400">New set at midnight</p>
                    <ChallengeList challenges={daily} />
                </section>
                <section aria-labelledby="weekly">
                    <h2 id="weekly" className="heading text-2xl">Weekly</h2>
                    <p className="mb-4 mt-1 text-sm text-slate-400">Resets every Monday</p>
                    <ChallengeList challenges={weekly} />
                </section>
            </div>
        </>
    );
};

export default Challenges;
