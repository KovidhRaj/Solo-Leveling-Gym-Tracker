import { useEffect } from 'react';
import { useWorkoutStore } from '../stores/workoutStore';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function ProgressPage() {
    const { workoutHistory, fetchHistory } = useWorkoutStore();

    useEffect(() => {
        fetchHistory();
    }, []);

    const chartData = workoutHistory
        .slice(-14)
        .map(w => ({
            date: new Date(w.date).toLocaleDateString('en', { month: 'short', day: 'numeric' }),
            xp: w.total_xp_earned,
            duration: w.duration_minutes,
        }));

    return (
        <div className="py-4">
            <h2 className="text-blue-400 text-sm font-bold tracking-widest mb-4">⬡ PROGRESS</h2>

            {/* Workout Count */}
            <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-[#0a0e1a] border border-blue-500/20 rounded-xl p-4 text-center">
                    <div className="text-3xl font-[Orbitron] font-black text-white">{workoutHistory.length}</div>
                    <div className="text-xs text-gray-500 tracking-widest mt-1">TOTAL WORKOUTS</div>
                </div>
                <div className="bg-[#0a0e1a] border border-purple-500/20 rounded-xl p-4 text-center">
                    <div className="text-3xl font-[Orbitron] font-black text-white">
                        {workoutHistory.reduce((sum, w) => sum + w.total_xp_earned, 0)}
                    </div>
                    <div className="text-xs text-gray-500 tracking-widest mt-1">TOTAL XP EARNED</div>
                </div>
            </div>

            {/* XP Chart */}
            {chartData.length > 0 && (
                <div className="bg-[#0a0e1a] border border-blue-500/20 rounded-xl p-4 mb-4">
                    <h3 className="text-sm text-gray-400 tracking-widest mb-3">XP PER SESSION</h3>
                    <ResponsiveContainer width="100%" height={180}>
                        <LineChart data={chartData}>
                            <XAxis dataKey="date" tick={{ fill: '#6b7280', fontSize: 10 }} />
                            <YAxis tick={{ fill: '#6b7280', fontSize: 10 }} />
                            <Tooltip
                                contentStyle={{ background: '#111827', border: '1px solid rgba(59,130,246,0.3)', borderRadius: 8 }}
                                labelStyle={{ color: '#9ca3af' }}
                            />
                            <Line type="monotone" dataKey="xp" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 3 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            )}

            {/* Workout History */}
            <h3 className="text-sm text-gray-400 tracking-widest mb-2">RECENT SESSIONS</h3>
            {workoutHistory.slice(-10).reverse().map(w => (
                <div key={w.id} className="bg-[#0a0e1a] border border-blue-500/15 rounded-xl p-3 mb-2 flex justify-between items-center">
                    <div>
                        <div className="text-sm text-white font-semibold">
                            {new Date(w.date).toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' })}
                        </div>
                        <div className="text-xs text-gray-500">{w.duration_minutes} min</div>
                    </div>
                    <div className="text-blue-400 font-mono text-sm">+{w.total_xp_earned} XP</div>
                </div>
            ))}

            {workoutHistory.length === 0 && (
                <p className="text-gray-500 text-sm text-center py-8">No workouts yet. Start training!</p>
            )}
        </div>
    );
}