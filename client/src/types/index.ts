export interface User {
    id: string;
    username: string;
    level: number;
    xp: number;
    rank: string;
}

export interface Stats {
    user_id: string;
    strength: number;
    endurance: number;
    agility: number;
    vitality: number;
}

export interface Exercise {
    id: string;
    name: string;
    description: string;
    target_muscles: string[];
    equipment: string;
    difficulty: string;
    video_url?: string;
}

export interface Workout {
    id: string;
    user_id: string;
    date: string;
    duration_minutes: number;
    total_xp_earned: number;
    exercises?: WorkoutExercise[];
}

export interface WorkoutExercise {
    id: string;
    workout_id: string;
    exercise_id: string;
    order: number;
    exercise?: Exercise;
    sets?: WorkoutSet[];
}

export interface WorkoutSet {
    id: string;
    workout_exercise_id: string;
    set_number: number;
    weight_kg: number;
    reps: number;
    rpe: number;
}

export interface DailyQuest {
    id: string;
    user_id: string;
    date: string;
    description: string;
    target_value: number;
    current_value: number;
    completed: boolean;
}

export interface MuscleStatus {
    [muscle: string]: {
        lastTrained: string;
        count: number;
    };
}