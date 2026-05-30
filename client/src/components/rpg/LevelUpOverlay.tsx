import { useEffect } from 'react';

interface LevelUpOverlayProps {
    level: number;
    visible: boolean;
    onClose: () => void;
}

export default function LevelUpOverlay({ level, visible, onClose }: LevelUpOverlayProps) {
    useEffect(() => {
        if (visible) {
            const timer = setTimeout(onClose, 3000);
            return () => clearTimeout(timer);
        }
    }, [visible, onClose]);

    if (!visible) return null;

    return (
        <div className="fixed inset-0 bg-black/85 flex flex-col items-center justify-center z-[100]" onClick={onClose}>
            <div className="animate-slide-up text-center">
                <div className="text-blue-400 text-sm tracking-[0.3em] font-semibold mb-2">━━━ SYSTEM ━━━</div>
                <div className="font-[Orbitron] text-5xl font-black text-white mb-2">LEVEL UP!</div>
                <div
                    className="text-7xl font-black font-[Orbitron]"
                    style={{
                        background: 'linear-gradient(135deg, #3b82f6, #7c3aed, #a855f7)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        filter: 'drop-shadow(0 0 20px rgba(124,58,237,0.5))',
                    }}
                >
                    {level}
                </div>
                <div className="text-gray-500 text-xs tracking-widest mt-4">━━━━━━━━━━━━━━━━</div>
            </div>
        </div>
    );
}