import { useEffect, useState } from 'react';
import { useAuthStore } from '../stores/authStore';
import { statsAPI } from '../api/client';
import { Stats } from '../types';
import XPBar from '../components/ui/XPBar';
import RankBadge from '../components/ui/RankBadge';
import QuestBoard from '../components/rpg/QuestBoard';
import StatsRadar from '../components/rpg/StatsRadar';

export default function DashboardPage() {
    const user = useAuthStore(s => s.user);
    const [stats, setStats] = useState<Stats | null>(null);
    const [userInfo, setUserInfo] = useState<{ level: number; xp: number; rank: string } | null>(null);

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        try {
            const res = await statsAPI.get();
            setStats(res.data.stats);
            setUserInfo({ level: res.data.level, xp: res.data.xp, rank: res.data.rank });
        } catch (err) {
            console.error('Failed to load stats');
        }
    };

    const displayUser = userInfo || user;

    return (
        <div className="py-4">
            {/* Hunter Header */}
            {displayUser && (
                <div className="bg-[#0a0e1a] border border-blue-500/20 rounded-xl p-4 flex items-center gap-4 mb-4">
                    <RankBadge rank={displayUser.rank} />
                    <div className="flex-1">
                        <div className="flex justify-between items-baseline">
                            <h1 className="text-xl font-bold text-white tracking-wide">
                                {user?.username || 'HUNTER'}
                            </h1>
                            <span className="text-xs font-semibold tracking-widest text-blue-400">
                                {displayUser.rank}-RANK
                            </span>
                        </div>
                        <XPBar xp={displayUser.xp} level={displayUser.level} />
                    </div>
                </div>
            )}

            {/* Responsive grid — stacked on mobile, side-by-side on tablet+ */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {stats && <StatsRadar stats={stats} />}
                <QuestBoard />
            </div>
        </div>
    );
}