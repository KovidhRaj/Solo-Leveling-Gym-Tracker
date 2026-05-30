import { NavLink } from 'react-router-dom';
import { Home, Dumbbell, Map, TrendingUp, User, Search } from 'lucide-react';

const links = [
    { to: '/dashboard', icon: Home, label: 'Home' },
    { to: '/workout', icon: Dumbbell, label: 'Workout' },
    { to: '/bodymap', icon: Map, label: 'Body Map' },
    { to: '/exercises', icon: Search, label: 'Exercises' },
    { to: '/progress', icon: TrendingUp, label: 'Progress' },
    { to: '/profile', icon: User, label: 'Profile' },
];

export default function Navbar() {
    return (
        <>
            <nav className="fixed bottom-0 left-0 right-0 bg-[#0a0e1a] border-t border-blue-500/20 px-2 py-2 z-50">
                <div className="flex justify-around items-center max-w-md mx-auto">
                    {links.map(({ to, icon: Icon, label }) => (
                        <NavLink
                            key={to}
                            to={to}
                            className={({ isActive }) =>
                                `flex flex-col items-center gap-0.5 text-xs transition-colors ${isActive ? 'text-blue-400' : 'text-gray-500 hover:text-gray-300'
                                }`
                            }
                        >
                            <Icon size={20} />
                            <span>{label}</span>
                        </NavLink>
                    ))}
                </div>
            </nav>
            <nav className="hidden lg:flex fixed left-0 top-0 bottom-0 w-20 bg-[#0a0e1a] border-r border-blue-500/20 flex-col items-center py-6 gap-2 z-50">
                <div className="text-blue-400 font-[Orbitron] font-black text-lg mb-6">SL</div>
                {links.map(({ to, icon: Icon, label }) => (
                    <NavLink
                        key={to}
                        to={to}
                        className={({ isActive }) =>
                            `flex flex-col items-center gap-1 p-3 rounded-xl transition-colors w-16 ${isActive ? 'text-blue-400 bg-blue-500/10' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
                            }`
                        }
                    >
                        <Icon size={20} />
                        <span className="text-[10px]">{label}</span>
                    </NavLink>
                ))}
            </nav>
        </>
    );
}
