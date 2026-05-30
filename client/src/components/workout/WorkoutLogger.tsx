import { useState, useEffect } from 'react';
import { useWorkoutStore } from '../../stores/workoutStore';
import { exerciseAPI } from '../../api/client';
import { Exercise } from '../../types';
import { Plus, X, Check } from 'lucide-react';
import SystemWindow from '../ui/SystemWindow';

export default function WorkoutLogger() {
    const { activeWorkout, startWorkout, addExercise, addSet } = useWorkoutStore();
    const [exercises, setExercises] = useState<Exercise[]>([]);
    const [showExercisePicker, setShowExercisePicker] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // Set form state
    const [setForm, setSetForm] = useState<{ weId: string; weight: string; reps: string; rpe: string } | null>(null);

    useEffect(() => {
        exerciseAPI.getAll().then(res => setExercises(res.data));
    }, []);

    const filteredExercises = exercises.filter(e =>
        e.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleAddExercise = async (exercise: Exercise) => {
        const order = (activeWorkout?.exercises?.length || 0) + 1;
        await addExercise(exercise.id, order);
        setShowExercisePicker(false);
        setSearchQuery('');
    };

    const handleAddSet = async () => {
        if (!setForm) return;
        const setNumber = (activeWorkout?.exercises?.find(e => e.id === setForm.weId)?.sets?.length || 0) + 1;
        await addSet(setForm.weId, {
            set_number: setNumber,
            weight_kg: parseFloat(setForm.weight) || 0,
            reps: parseInt(setForm.reps) || 0,
            rpe: parseInt(setForm.rpe) || 5,
        });
        setSetForm(null);
    };

    if (!activeWorkout) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <div className="text-gray-500 text-sm tracking-widest mb-4">NO ACTIVE WORKOUT</div>
                <button
                    onClick={startWorkout}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-3 px-8 rounded-xl tracking-widest hover:from-blue-500 hover:to-purple-500 transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                >
                    ⚔ BEGIN TRAINING
                </button>
            </div>
        );
    }

    return (
        <div>
            {/* Workout Exercises */}
            {activeWorkout.exercises?.map(we => (
                <div key={we.id} className="bg-[#0a0e1a] border border-blue-500/20 rounded-xl p-4 mb-3">
                    <div className="flex justify-between items-center mb-3">
                        <h4 className="font-bold text-white">{we.exercise?.name}</h4>
                        <span className="text-xs text-gray-500">{we.exercise?.equipment}</span>
                    </div>

                    {/* Sets */}
                    {we.sets && we.sets.length > 0 && (
                        <div className="mb-2">
                            <div className="grid grid-cols-4 text-xs text-gray-500 mb-1 px-1">
                                <span>SET</span><span>KG</span><span>REPS</span><span>RPE</span>
                            </div>
                            {we.sets.map(s => (
                                <div key={s.id} className="grid grid-cols-4 text-sm text-gray-300 bg-[#1e2840]/40 rounded px-1 py-1 mb-1">
                                    <span>{s.set_number}</span>
                                    <span>{s.weight_kg}</span>
                                    <span>{s.reps}</span>
                                    <span>{s.rpe}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Add Set Button */}
                    {setForm?.weId === we.id ? (
                        <div className="flex gap-2 mt-2">
                            <input
                                type="number" placeholder="kg" value={setForm.weight}
                                onChange={e => setSetForm({ ...setForm, weight: e.target.value })}
                                className="w-1/3 bg-[#1e2840] border border-blue-500/20 rounded px-2 py-1 text-sm text-white"
                            />
                            <input
                                type="number" placeholder="reps" value={setForm.reps}
                                onChange={e => setSetForm({ ...setForm, reps: e.target.value })}
                                className="w-1/3 bg-[#1e2840] border border-blue-500/20 rounded px-2 py-1 text-sm text-white"
                            />
                            <input
                                type="number" placeholder="rpe" value={setForm.rpe}
                                onChange={e => setSetForm({ ...setForm, rpe: e.target.value })}
                                className="w-1/4 bg-[#1e2840] border border-blue-500/20 rounded px-2 py-1 text-sm text-white"
                            />
                            <button onClick={handleAddSet} className="text-green-400 hover:text-green-300">
                                <Check size={18} />
                            </button>
                            <button onClick={() => setSetForm(null)} className="text-red-400 hover:text-red-300">
                                <X size={18} />
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={() => setSetForm({ weId: we.id, weight: '', reps: '', rpe: '5' })}
                            className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 mt-1"
                        >
                            <Plus size={14} /> Add Set
                        </button>
                    )}
                </div>
            ))}

            {/* Add Exercise Button */}
            <button
                onClick={() => setShowExercisePicker(true)}
                className="w-full py-3 border border-dashed border-blue-500/30 rounded-xl text-blue-400 text-sm font-semibold hover:bg-blue-500/10 transition-colors flex items-center justify-center gap-2"
            >
                <Plus size={16} /> Add Exercise
            </button>

            {/* Exercise Picker Modal */}
            <SystemWindow title="SELECT EXERCISE" visible={showExercisePicker} onClose={() => setShowExercisePicker(false)}>
                <input
                    type="text"
                    placeholder="Search exercises..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full bg-[#1e2840] border border-blue-500/20 rounded-lg px-3 py-2 text-sm text-white mb-3 outline-none focus:border-blue-500/50"
                />
                <div className="max-h-60 overflow-y-auto">
                    {filteredExercises.map(ex => (
                        <button
                            key={ex.id}
                            onClick={() => handleAddExercise(ex)}
                            className="w-full text-left p-3 rounded-lg hover:bg-blue-500/10 transition-colors mb-1"
                        >
                            <div className="font-semibold text-gray-200">{ex.name}</div>
                            <div className="text-xs text-gray-500">{ex.target_muscles.join(', ')} · {ex.equipment}</div>
                        </button>
                    ))}
                </div>
            </SystemWindow>
        </div>
    );
}