import { useState, useEffect, useRef } from 'react';
import { useAuthStore } from '../stores/authStore';
import { userAPI } from '../api/client';
import { useNavigate } from 'react-router-dom';
import RankBadge from '../components/ui/RankBadge';
import { LogOut, Camera, Save } from 'lucide-react';

export default function ProfilePage() {
    const { user, logout } = useAuthStore();
    const navigate = useNavigate();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [bio, setBio] = useState('');
    const [avatarUrl, setAvatarUrl] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            const res = await userAPI.getProfile();
            setBio(res.data.bio || '');
            setAvatarUrl(res.data.avatar_url || '');
        } catch (err) {
            console.error('Failed to load profile');
        }
    };

    const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setLoading(true);
        try {
            const res = await userAPI.uploadAvatar(file);
            setAvatarUrl(res.data.avatar_url);
        } catch (err) {
            console.error('Failed to upload avatar');
        } finally {
            setLoading(false);
        }
    };

    const handleSaveBio = async () => {
        try {
            await userAPI.updateProfile({ bio });
            setIsEditing(false);
        } catch (err) {
            console.error('Failed to update bio');
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="py-4">
            <h2 className="text-blue-400 text-sm font-bold tracking-widest mb-4">⬡ HUNTER PROFILE</h2>

            {user && (
                <div className="bg-[#0a0e1a] border border-blue-500/20 rounded-xl p-6 text-center mb-4">
                    {/* Avatar */}
                    <div className="relative inline-block mb-3">
                        {avatarUrl ? (
                            <img
                                src={avatarUrl}
                                alt="Avatar"
                                className="w-24 h-24 rounded-full object-cover border-2 border-blue-500/30"
                            />
                        ) : (
                            <RankBadge rank={user.rank} size="lg" />
                        )}
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            className="absolute bottom-0 right-0 bg-blue-600 p-1.5 rounded-full hover:bg-blue-500 transition-colors"
                        >
                            <Camera size={14} className="text-white" />
                        </button>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleAvatarUpload}
                            className="hidden"
                        />
                    </div>

                    {loading && <p className="text-xs text-blue-400 mb-2">Uploading...</p>}

                    <h2 className="text-2xl font-bold text-white">{user.username}</h2>
                    <p className="text-gray-500 text-sm mt-1">Level {user.level} · {user.rank}-Rank Hunter</p>

                    {/* Bio */}
                    <div className="mt-4 text-left">
                        <div className="flex justify-between items-center mb-1">
                            <label className="text-xs text-gray-400 tracking-widest">ABOUT</label>
                            {!isEditing ? (
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="text-xs text-blue-400 hover:text-blue-300"
                                >
                                    Edit
                                </button>
                            ) : (
                                <button
                                    onClick={handleSaveBio}
                                    className="text-xs text-green-400 hover:text-green-300 flex items-center gap-1"
                                >
                                    <Save size={12} /> Save
                                </button>
                            )}
                        </div>
                        {isEditing ? (
                            <textarea
                                value={bio}
                                onChange={e => setBio(e.target.value)}
                                placeholder="Write something about yourself..."
                                className="w-full bg-[#1e2840] border border-blue-500/20 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-blue-500/50 resize-none h-24"
                            />
                        ) : (
                            <p className="text-sm text-gray-300">
                                {bio || 'No bio yet. Tap edit to write something.'}
                            </p>
                        )}
                    </div>
                </div>
            )}

            <button
                onClick={handleLogout}
                className="w-full bg-red-500/10 border border-red-500/30 text-red-400 font-semibold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-red-500/20 transition-colors"
            >
                <LogOut size={16} /> LOGOUT
            </button>
        </div>
    );
}