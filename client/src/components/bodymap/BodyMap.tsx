import { useState, useEffect } from 'react';
import Model from 'react-body-highlighter';
import { bodymapAPI, exerciseAPI } from '../../api/client';
import { MuscleStatus, Exercise } from '../../types';
import SystemWindow from '../ui/SystemWindow';

export default function BodyMap() {
    const [view, setView] = useState<'anterior' | 'posterior'>('anterior');
    const [muscleStatus, setMuscleStatus] = useState<MuscleStatus>({});
    const [exercises, setExercises] = useState<Exercise[]>([]);
    const [selectedMuscle, setSelectedMuscle] = useState<string | null>(null);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [statusRes, exerciseRes] = await Promise.all([
                bodymapAPI.getStatus(),
                exerciseAPI.getAll(),
            ]);
            setMuscleStatus(statusRes.data);
            setExercises(exerciseRes.data);
        } catch (err) {
            console.error('Failed to load body map data');
        }
    };

    // Build exercise data for the highlighter based on muscle status
    const modelData = Object.entries(muscleStatus).map(([muscle, data]) => ({
        name: `Trained ${data.count}x`,
        muscles: [muscle] as any[],
        frequency: Math.min(data.count, 3),
    }));

    const filteredExercises = selectedMuscle
        ? exercises.filter(e => e.target_muscles.includes(selectedMuscle))
        : [];

    return (
        <div>
            {/* View Toggle */}
            <div className="flex gap-2 mb-4">
                {(['anterior', 'posterior'] as const).map(v => (
                    <button
                        key={v}
                        onClick={() => setView(v)}
                        className={`flex-1 py-2 rounded-lg border text-sm font-semibold tracking-widest uppercase transition-all ${view === v
                            ? 'border-blue-500/50 bg-blue-500/15 text-blue-400'
                            : 'border-gray-700/50 bg-[#111827]/60 text-gray-500 hover:text-gray-300'
                            }`}
                    >
                        {v === 'anterior' ? '⟨ FRONT ⟩' : '⟨ BACK ⟩'}
                    </button>
                ))}
            </div>

            {/* Body Model */}
            <div className="flex justify-center bg-[#0a0e1a] border border-blue-500/15 rounded-xl p-6">
                <Model
                    data={modelData}
                    style={{ width: '16rem' }}
                    onClick={({ muscle }) => setSelectedMuscle(muscle)}
                    type={view}
                    highlightedColors={['#1e40af', '#3b82f6', '#7c3aed']}
                    bodyColor="#1a1a2e"
                />
            </div>

            {/* Legend */}
            <div className="flex justify-center gap-3 mt-3 flex-wrap">
                {[
                    { label: 'Rest', color: '#1a1a2e' },
                    { label: 'Light', color: '#1e40af' },
                    { label: 'Moderate', color: '#3b82f6' },
                    { label: 'Heavy', color: '#7c3aed' },
                ].map(item => (
                    <div key={item.label} className="flex items-center gap-1">
                        <div className="w-2.5 h-2.5 rounded-sm border border-white/10" style={{ background: item.color }} />
                        <span className="text-xs text-gray-500">{item.label}</span>
                    </div>
                ))}
            </div>

            {/* Muscle Detail Modal */}
            <SystemWindow title="MUSCLE STATUS" visible={!!selectedMuscle} onClose={() => setSelectedMuscle(null)}>
                {selectedMuscle && (
                    <div>
                        <h3 className="text-xl font-bold text-white mb-1 capitalize">{selectedMuscle.replace('-', ' ')}</h3>
                        {muscleStatus[selectedMuscle] && (
                            <p className="text-xs text-gray-400 mb-4">
                                Trained {muscleStatus[selectedMuscle].count}x this week
                            </p>
                        )}
                        <p className="text-blue-400 text-xs tracking-widest font-semibold mb-2">EXERCISES</p>
                        {filteredExercises.length > 0 ? (
                            filteredExercises.map(ex => (
                                <div key={ex.id} className="bg-[#1e2840]/60 border border-blue-500/15 rounded-lg p-3 mb-2">
                                    <div className="font-semibold text-gray-200">{ex.name}</div>
                                    <div className="text-xs text-gray-500">{ex.equipment} · {ex.difficulty}</div>
                                </div>
                            ))
                        ) : (
                            <p className="text-gray-500 text-sm">No exercises found for this muscle.</p>
                        )}
                    </div>
                )}
            </SystemWindow>
        </div>
    );
}