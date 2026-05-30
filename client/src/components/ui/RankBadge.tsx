import { getRankColor } from '../../utils/ranks';

interface RankBadgeProps {
    rank: string;
    size?: 'sm' | 'md' | 'lg';
}

export default function RankBadge({ rank, size = 'md' }: RankBadgeProps) {
    const color = getRankColor(rank);
    const sizes = {
        sm: 'w-8 h-8 text-xs',
        md: 'w-14 h-14 text-xl',
        lg: 'w-20 h-20 text-3xl',
    };

    return (
        <div
            className={`${sizes[size]} rounded-full flex items-center justify-center font-[Orbitron] font-black animate-glow`}
            style={{
                background: `radial-gradient(circle, ${color}33, ${color}11)`,
                border: `2px solid ${color}`,
                color: color,
            }}
        >
            {rank}
        </div>
    );
}