import WorkoutLogger from '../components/workout/WorkoutLogger';

export default function WorkoutPage() {
    return (
        <div className="py-4">
            <h2 className="text-blue-400 text-sm font-bold tracking-widest mb-4">⚔ TRAINING SESSION</h2>
            <WorkoutLogger />
        </div>
    );
}