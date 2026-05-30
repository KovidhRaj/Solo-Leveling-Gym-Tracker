import { useState, useEffect } from 'react';
import { exerciseAPI } from '../api/client';
import { Exercise } from '../types';
import { Search, Play } from 'lucide-react';
import { MUSCLE_GROUPS, EQUIPMENT_LIST } from '../utils/constants';
import SystemWindow from '../components/ui/SystemWindow';

function getYouTubeId(url: string): string | null {
    const match = url.match(/(?:v=|\/)([\w-]{11})/);
    return match ? match[1] : null;
}

export default function ExercisesPage() {
    const [exercises, setExercises] = useState<Exercise[]>([]);
    const [search, setSearch] = useState('');
    const [filterMuscle, setFilterMuscle] = useState('');
    const [filterEquipment, setFilterEquipment] = useState('');
    const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

    useEffect(() => {
        exerciseAPI.getAll().then(res => setExercises(res.data));
    }, []);

    const filtered = exercises.filter(e => {
        const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase());
        const matchesMuscle = !filterMuscle || e.target_muscles.includes(filterMuscle);
        const matchesEquip = !filterEquipment || e.equipment === filterEquipment;
        return matchesSearch && matchesMuscle && matchesEquip;
    });

    const videoId = selectedExercise?.video_url ? getYouTubeId(selectedExercise.video_url) : null;

    return (
        <div className="py-4">
            <h2 className="text-blue-400 text-sm font-bold tracking-widest mb-4">⬡ EXERCISE DATABASE</h2>

            {/* Search */}
            <div className="relative mb-3">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                    type="text" value={search} onChange={e => setSearch(e.target.value)}
                    placeholder="Search exercises..."
                    className="w-full bg-[#0a0e1a] border border-blue-500/20 rounded-lg pl-9 pr-3 py-2.5 text-sm text-white outline-none focus:border-blue-500/50"
                />
            </div>

            {/* Filters */}
            <div className="flex gap-2 mb-4">
                <select
                    value={filterMuscle} onChange={e => setFilterMuscle(e.target.value)}
                    className="flex-1 bg-[#0a0e1a] border border-blue-500/20 rounded-lg px-2 py-2 text-sm text-gray-300 outline-none"
                >
                    <option value="">All Muscles</option>
                    {MUSCLE_GROUPS.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
                <select
                    value={filterEquipment} onChange={e => setFilterEquipment(e.target.value)}
                    className="flex-1 bg-[#0a0e1a] border border-blue-500/20 rounded-lg px-2 py-2 text-sm text-gray-300 outline-none"
                >
                    <option value="">All Equipment</option>
                    {EQUIPMENT_LIST.map(eq => <option key={eq} value={eq}>{eq}</option>)}
                </select>
            </div>

            {/* Exercise List */}
            {filtered.map(ex => (
                <button
                    key={ex.id}
                    onClick={() => setSelectedExercise(ex)}
                    className="w-full text-left bg-[#0a0e1a] border border-blue-500/15 rounded-xl p-4 mb-2 hover:border-blue-500/40 transition-colors"
                >
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-bold text-white flex items-center gap-2">
                                {ex.name}
                                {ex.video_url && <Play size={14} className="text-blue-400" />}
                            </h3>
                            <p className="text-xs text-gray-500 mt-0.5">{ex.description}</p>
                        </div>
                        <span className={`text-xs px-2 py-0.5 rounded-full border ${ex.difficulty === 'beginner' ? 'border-green-500/30 text-green-400' :
                            ex.difficulty === 'intermediate' ? 'border-yellow-500/30 text-yellow-400' :
                                'border-red-500/30 text-red-400'
                            }`}>
                            {ex.difficulty}
                        </span>
                    </div>
                    <div className="flex gap-1 mt-2 flex-wrap">
                        {ex.target_muscles.map(m => (
                            <span key={m} className="text-xs bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded">
                                {m}
                            </span>
                        ))}
                    </div>
                </button>
            ))}

            {filtered.length === 0 && (
                <p className="text-gray-500 text-sm text-center py-8">No exercises found.</p>
            )}

            {/* Exercise Detail Modal */}
            <SystemWindow
                title="EXERCISE INFO"
                visible={!!selectedExercise}
                onClose={() => setSelectedExercise(null)}
            >
                {selectedExercise && (
                    <div>
                        <h3 className="text-xl font-bold text-white mb-1">{selectedExercise.name}</h3>
                        <p className="text-sm text-gray-400 mb-4">{selectedExercise.description}</p>

                        {/* Video Embed */}
                        {videoId && (
                            <div className="mb-4 rounded-lg overflow-hidden border border-blue-500/20">
                                <iframe
                                    width="100%"
                                    height="200"
                                    src={`https://www.youtube.com/embed/${videoId}`}
                                    title={selectedExercise.name}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                            </div>
                        )}

                        {/* Details */}
                        <div className="grid grid-cols-2 gap-2 mb-3">
                            <div className="bg-[#1e2840]/60 rounded-lg p-2 text-center">
                                <div className="text-xs text-gray-500">Equipment</div>
                                <div className="text-sm text-white capitalize">{selectedExercise.equipment}</div>
                            </div>
                            <div className="bg-[#1e2840]/60 rounded-lg p-2 text-center">
                                <div className="text-xs text-gray-500">Difficulty</div>
                                <div className={`text-sm capitalize ${selectedExercise.difficulty === 'beginner' ? 'text-green-400' :
                                    selectedExercise.difficulty === 'intermediate' ? 'text-yellow-400' :
                                        'text-red-400'
                                    }`}>{selectedExercise.difficulty}</div>
                            </div>
                        </div>

                        {/* Target Muscles */}
                        <div className="text-xs text-blue-400 tracking-widest font-semibold mb-2">TARGET MUSCLES</div>
                        <div className="flex gap-1 flex-wrap">
                            {selectedExercise.target_muscles.map(m => (
                                <span key={m} className="text-xs bg-blue-500/10 text-blue-400 px-2 py-1 rounded capitalize">
                                    {m.replace('-', ' ')}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </SystemWindow>
        </div>
    );
}