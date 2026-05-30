import { create } from 'zustand';
import { Workout } from '../types';
import { workoutAPI } from '../api/client';

interface WorkoutState {
    activeWorkout: Workout | null;
    workoutHistory: Workout[];
    isLoading: boolean;
    startWorkout: () => Promise<void>;
    fetchHistory: () => Promise<void>;
    fetchWorkout: (id: string) => Promise<void>;
    addExercise: (exerciseId: string, order: number) => Promise<void>;
    addSet: (workoutExerciseId: string, data: { set_number: number; weight_kg: number; reps: number; rpe: number }) => Promise<void>;
    clearActive: () => void;
}

export const useWorkoutStore = create<WorkoutState>((set, get) => ({
    activeWorkout: null,
    workoutHistory: [],
    isLoading: false,

    startWorkout: async () => {
        set({ isLoading: true });
        try {
            const res = await workoutAPI.create();
            set({ activeWorkout: res.data, isLoading: false });
        } catch {
            set({ isLoading: false });
        }
    },

    fetchHistory: async () => {
        set({ isLoading: true });
        try {
            const res = await workoutAPI.getAll();
            set({ workoutHistory: res.data, isLoading: false });
        } catch {
            set({ isLoading: false });
        }
    },

    fetchWorkout: async (id) => {
        set({ isLoading: true });
        try {
            const res = await workoutAPI.getById(id);
            set({ activeWorkout: res.data, isLoading: false });
        } catch {
            set({ isLoading: false });
        }
    },

    addExercise: async (exerciseId, order) => {
        const workout = get().activeWorkout;
        if (!workout) return;
        await workoutAPI.addExercise(workout.id, { exercise_id: exerciseId, order });
        // Refresh workout data
        const res = await workoutAPI.getById(workout.id);
        set({ activeWorkout: res.data });
    },

    addSet: async (workoutExerciseId, data) => {
        await workoutAPI.addSet(workoutExerciseId, data);
        const workout = get().activeWorkout;
        if (workout) {
            const res = await workoutAPI.getById(workout.id);
            set({ activeWorkout: res.data });
        }
    },

    clearActive: () => set({ activeWorkout: null }),
}));