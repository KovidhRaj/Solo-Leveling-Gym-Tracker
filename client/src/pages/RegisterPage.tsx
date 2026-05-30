import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';

export default function RegisterPage() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { register, isLoading, error } = useAuthStore();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await register(username, email, password);
        if (useAuthStore.getState().token) {
            navigate('/dashboard');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="w-full max-w-sm">
                <div className="text-center mb-8">
                    <div className="text-blue-400 text-xs tracking-[0.3em] font-semibold mb-2">━━━ SYSTEM ━━━</div>
                    <h1 className="font-[Orbitron] text-3xl font-black text-white mb-1">NEW HUNTER</h1>
                    <p className="text-gray-500 text-sm">Register to begin your training</p>
                </div>

                <div className="bg-[#0a0e1a] border border-blue-500/20 rounded-xl p-6">
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2 mb-4 text-red-400 text-sm">
                            {error}
                        </div>
                    )}

                    <div className="mb-4">
                        <label className="text-xs text-gray-400 tracking-widest block mb-1">HUNTER NAME</label>
                        <input
                            type="text" value={username} onChange={e => setUsername(e.target.value)}
                            className="w-full bg-[#1e2840] border border-blue-500/20 rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-blue-500/50"
                            placeholder="SungJinWoo"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="text-xs text-gray-400 tracking-widest block mb-1">EMAIL</label>
                        <input
                            type="email" value={email} onChange={e => setEmail(e.target.value)}
                            className="w-full bg-[#1e2840] border border-blue-500/20 rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-blue-500/50"
                            placeholder="hunter@solo.com"
                        />
                    </div>

                    <div className="mb-6">
                        <label className="text-xs text-gray-400 tracking-widest block mb-1">PASSWORD</label>
                        <input
                            type="password" value={password} onChange={e => setPassword(e.target.value)}
                            className="w-full bg-[#1e2840] border border-blue-500/20 rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-blue-500/50"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        onClick={handleSubmit}
                        disabled={isLoading}
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-3 rounded-xl tracking-widest hover:from-blue-500 hover:to-purple-500 transition-all disabled:opacity-50"
                    >
                        {isLoading ? 'CREATING...' : 'BECOME A HUNTER'}
                    </button>
                </div>

                <p className="text-center text-gray-500 text-sm mt-4">
                    Already a hunter? <Link to="/login" className="text-blue-400 hover:text-blue-300">Login</Link>
                </p>
            </div>
        </div>
    );
}