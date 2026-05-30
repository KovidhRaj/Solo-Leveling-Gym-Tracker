export const RANKS = [
    { rank: 'E', minLevel: 1, color: '#6b7280' },
    { rank: 'D', minLevel: 10, color: '#3b82f6' },
    { rank: 'C', minLevel: 15, color: '#22c55e' },
    { rank: 'B', minLevel: 20, color: '#eab308' },
    { rank: 'A', minLevel: 25, color: '#f97316' },
    { rank: 'S', minLevel: 30, color: '#ef4444' },
    { rank: 'SS', minLevel: 40, color: '#a855f7' },
    { rank: 'National', minLevel: 50, color: '#06b6d4' },
];

export function getRankColor(rank: string): string {
    return RANKS.find(r => r.rank === rank)?.color || '#6b7280';
}

export function getXpForNextLevel(level: number): number {
    return level * 80;
}