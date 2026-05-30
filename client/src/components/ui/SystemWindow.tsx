import { X } from 'lucide-react';

interface SystemWindowProps {
    title: string;
    visible: boolean;
    onClose: () => void;
    children: React.ReactNode;
}

export default function SystemWindow({ title, visible, onClose, children }: SystemWindowProps) {
    if (!visible) return null;

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="animate-slide-up w-full max-w-sm bg-gradient-to-br from-[#0a0e1a] via-[#111827] to-[#0a0e1a] border border-blue-500/30 rounded-xl overflow-hidden shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 px-5 py-3 border-b border-blue-500/30 flex justify-between items-center">
                    <span className="text-blue-400 font-bold text-sm tracking-widest uppercase font-[Rajdhani]">
                        ⬡ {title}
                    </span>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-300 transition-colors">
                        <X size={18} />
                    </button>
                </div>
                {/* Content */}
                <div className="p-5">{children}</div>
            </div>
        </div>
    );
}