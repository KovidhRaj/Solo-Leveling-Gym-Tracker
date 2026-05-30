import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from 'recharts';
import { Stats } from '../../types';

interface StatsRadarProps {
    stats: Stats;
}

export default function StatsRadar({ stats }: StatsRadarProps) {
    const data = [
        { stat: 'STR', value: stats.strength },
        { stat: 'END', value: stats.endurance },
        { stat: 'AGI', value: stats.agility },
        { stat: 'VIT', value: stats.vitality },
    ];

    return (
        <div className="bg-[#0a0e1a] border border-blue-500/20 rounded-xl p-4">
            <h3 className="text-blue-400 text-sm font-bold tracking-widest mb-2">⬡ HUNTER STATS</h3>
            <ResponsiveContainer width="100%" height={200}>
                <RadarChart data={data}>
                    <PolarGrid stroke="rgba(59,130,246,0.2)" />
                    <PolarAngleAxis dataKey="stat" tick={{ fill: '#9ca3af', fontSize: 12, fontFamily: 'Rajdhani' }} />
                    <Radar
                        dataKey="value"
                        stroke="#3b82f6"
                        fill="#3b82f6"
                        fillOpacity={0.2}
                        strokeWidth={2}
                    />
                </RadarChart>
            </ResponsiveContainer>
        </div>
    );
}