import { useEffect, useState } from 'react';
import { questAPI } from '../../api/client';
import { DailyQuest } from '../../types';

export default function QuestBoard() {
    const [quests, setQuests] = useState<DailyQuest[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadQuests();
    }, []);

    const loadQuests = async () => {
        try {
            const res = await questAPI.getDaily();
            if (res.data.length === 0) {
                await questAPI.generate();
                const res2 = await questAPI.getDaily();
                setQuests(res2.data);
            } else {
                setQuests(res.data);
            }
        } catch (err) {
            console.error('Failed to load quests');
        } finally {
            setLoading(false);
        }
    };

    const updateProgress = async (quest: DailyQuest, increment: number) => {
        const newValue = Math.min(quest.current_value + increment, quest.target_value);
        try {
            await questAPI.updateProgress(quest.id, newValue);
            setQuests(prev => prev.map(q => q.id === quest.id ? { ...q, current_value: newValue, completed: newValue >= quest.target_value } : q));
        } catch (err) {
            console.error('Failed to update quest');
        }
    };

    if (loading) return <div className="text-gray-500 text-sm">Loading quests...</div>;

    return (
        <div className="bg-[#0a0e1a] border border-purple-500/30 rounded-xl p-4">
            <h3 className="text-purple-400 text-sm font-bold tracking-widest mb-3">⚔ DAILY QUEST</h3>
            {quests.map(quest => (
                <div key={quest.id} className="mb-3">
                    <div className="flex justify-between text-sm mb-1">
                        <span className={quest.completed ? 'text-green-400' : 'text-gray-300'}>
                            {quest.completed ? '✓ ' : ''}{quest.description}
                        </span>
                        <span className="text-gray-500 font-mono text-xs">
                            {quest.current_value}/{quest.target_value}
                        </span>
                    </div>
                    <div className="h-1 bg-[#1e2840] rounded-full overflow-hidden">
                        <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                                width: `${(quest.current_value / quest.target_value) * 100}%`,
                                background: quest.completed
                                    ? 'linear-gradient(90deg, #059669, #22c55e)'
                                    : 'linear-gradient(90deg, #7c3aed, #a855f7)',
                            }}
                        />
                    </div>
                    {!quest.completed && (
                        <button
                            onClick={() => updateProgress(quest, 10)}
                            className="mt-1 text-xs text-purple-400 hover:text-purple-300 transition-colors"
                        >
                            +10 progress
                        </button>
                    )}
                </div>
            ))}
        </div>
    );
}