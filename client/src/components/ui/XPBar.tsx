import { getXpForNextLevel } from '../../utils/ranks';

interface XPBarProps {
    xp: number;
    level: number;
}

export default function XPBar({ xp, level }: XPBarProps) {
    const max = getXpForNextLevel(level);
    const current = xp % max;
    const pct = Math.min((current / max) * 100, 100);

    return (
        <div className="w-full">
            <div className="flex justify-between mb-1">
                <span className="text-gray-400 text-xs tracking-widest font-[Rajdhani]">LEVEL {level}</span>
                <span className="text-blue-400 text-xs font-mono">{current} / {max} XP</span>
            </div>
            <div className="h-1.5 bg-[#1e2840] rounded-full overflow-hidden border border-blue-500/20">
                <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-700 via-blue-500 to-purple-500 shadow-[0_0_8px_rgba(59,130,246,0.5)] animate-xp-fill"
                    style={{ width: `${pct}%` }}
                />
            </div>
        </div>
    );
}