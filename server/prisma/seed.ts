import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const exercises = [
    // Chest
    { name: "Bench Press", description: "Barbell chest press on flat bench", target_muscles: ["chest", "triceps", "front-deltoids"], equipment: "barbell", difficulty: "intermediate", video_url: "https://www.youtube.com/watch?v=rT7DgCr-3pg" },
    { name: "Push Ups", description: "Bodyweight chest press", target_muscles: ["chest", "triceps", "front-deltoids"], equipment: "bodyweight", difficulty: "beginner", video_url: "https://www.youtube.com/watch?v=IODxDxX7oi4" },
    { name: "Incline Dumbbell Press", description: "Dumbbell press on incline bench", target_muscles: ["chest", "front-deltoids"], equipment: "dumbbell", difficulty: "intermediate", video_url: "https://www.youtube.com/watch?v=8iPEnn-ltC8" },
    { name: "Cable Fly", description: "Cable crossover chest fly", target_muscles: ["chest"], equipment: "cable", difficulty: "beginner", video_url: "https://www.youtube.com/watch?v=taI4XduLpTk" },
    { name: "Dips", description: "Parallel bar dips", target_muscles: ["chest", "triceps"], equipment: "bodyweight", difficulty: "intermediate", video_url: "https://www.youtube.com/watch?v=2z8JmcrW-As" },

    // Back
    { name: "Pull Ups", description: "Bodyweight vertical pull", target_muscles: ["upper-back", "biceps"], equipment: "bodyweight", difficulty: "intermediate", video_url: "https://www.youtube.com/watch?v=eGo4IYlbE5g" },
    { name: "Barbell Row", description: "Bent-over barbell row", target_muscles: ["upper-back", "biceps", "lower-back"], equipment: "barbell", difficulty: "intermediate", video_url: "https://www.youtube.com/watch?v=FWJR5Ve8bnQ" },
    { name: "Lat Pulldown", description: "Cable lat pulldown", target_muscles: ["upper-back", "biceps"], equipment: "cable", difficulty: "beginner", video_url: "https://www.youtube.com/watch?v=CAwf7n6Luuc" },
    { name: "Deadlift", description: "Barbell deadlift from floor", target_muscles: ["lower-back", "hamstring", "gluteal", "trapezius"], equipment: "barbell", difficulty: "advanced", video_url: "https://www.youtube.com/watch?v=op9kVnSso6Q" },
    { name: "Seated Row", description: "Cable seated row", target_muscles: ["upper-back", "biceps"], equipment: "cable", difficulty: "beginner", video_url: "https://www.youtube.com/watch?v=GZbfZ033f74" },

    // Shoulders
    { name: "Overhead Press", description: "Standing barbell shoulder press", target_muscles: ["front-deltoids", "triceps"], equipment: "barbell", difficulty: "intermediate", video_url: "https://www.youtube.com/watch?v=2yjwXTZQDDI" },
    { name: "Lateral Raise", description: "Dumbbell side raise", target_muscles: ["front-deltoids"], equipment: "dumbbell", difficulty: "beginner", video_url: "https://www.youtube.com/watch?v=3VcKaXpzqRo" },
    { name: "Face Pull", description: "Cable face pull for rear delts", target_muscles: ["back-deltoids", "trapezius"], equipment: "cable", difficulty: "beginner", video_url: "https://www.youtube.com/watch?v=rep-qVOkqgk" },
    { name: "Arnold Press", description: "Rotating dumbbell shoulder press", target_muscles: ["front-deltoids", "triceps"], equipment: "dumbbell", difficulty: "intermediate", video_url: "https://www.youtube.com/watch?v=3ml7BH7mNwQ" },
    { name: "Reverse Fly", description: "Rear delt dumbbell fly", target_muscles: ["back-deltoids"], equipment: "dumbbell", difficulty: "beginner", video_url: "https://www.youtube.com/watch?v=ttvfGg9d76c" },

    // Arms
    { name: "Bicep Curl", description: "Dumbbell bicep curl", target_muscles: ["biceps"], equipment: "dumbbell", difficulty: "beginner", video_url: "https://www.youtube.com/watch?v=ykJmrZ5v0Oo" },
    { name: "Hammer Curl", description: "Neutral grip dumbbell curl", target_muscles: ["biceps", "forearm"], equipment: "dumbbell", difficulty: "beginner", video_url: "https://www.youtube.com/watch?v=zC3nLlEvin4" },
    { name: "Tricep Pushdown", description: "Cable tricep pushdown", target_muscles: ["triceps"], equipment: "cable", difficulty: "beginner", video_url: "https://www.youtube.com/watch?v=2-LAMcpzODU" },
    { name: "Skull Crusher", description: "Lying barbell tricep extension", target_muscles: ["triceps"], equipment: "barbell", difficulty: "intermediate", video_url: "https://www.youtube.com/watch?v=d_KZxkY_0cM" },
    { name: "Wrist Curl", description: "Dumbbell wrist curl for forearms", target_muscles: ["forearm"], equipment: "dumbbell", difficulty: "beginner", video_url: "https://www.youtube.com/watch?v=7ac_sRKqan4" },

    // Legs
    { name: "Squat", description: "Barbell back squat", target_muscles: ["quadriceps", "gluteal", "hamstring"], equipment: "barbell", difficulty: "intermediate", video_url: "https://www.youtube.com/watch?v=ultWZbUMPL8" },
    { name: "Leg Press", description: "Machine leg press", target_muscles: ["quadriceps", "gluteal"], equipment: "machine", difficulty: "beginner", video_url: "https://www.youtube.com/watch?v=IZxyjW7MPJQ" },
    { name: "Lunges", description: "Walking or stationary lunges", target_muscles: ["quadriceps", "gluteal"], equipment: "dumbbell", difficulty: "beginner", video_url: "https://www.youtube.com/watch?v=QOVaHwm-Q6U" },
    { name: "Leg Extension", description: "Machine quad extension", target_muscles: ["quadriceps"], equipment: "machine", difficulty: "beginner", video_url: "https://www.youtube.com/watch?v=YyvSfVjQeL0" },
    { name: "Leg Curl", description: "Machine hamstring curl", target_muscles: ["hamstring"], equipment: "machine", difficulty: "beginner", video_url: "https://www.youtube.com/watch?v=1Tq3QdYUuHs" },
    { name: "Romanian Deadlift", description: "Stiff-leg dumbbell deadlift", target_muscles: ["hamstring", "gluteal", "lower-back"], equipment: "dumbbell", difficulty: "intermediate", video_url: "https://www.youtube.com/watch?v=jEy_czb3RKA" },
    { name: "Calf Raise", description: "Standing calf raise", target_muscles: ["calves"], equipment: "machine", difficulty: "beginner", video_url: "https://www.youtube.com/watch?v=gwLzBJYoWlI" },
    { name: "Hip Thrust", description: "Barbell hip thrust for glutes", target_muscles: ["gluteal", "hamstring"], equipment: "barbell", difficulty: "intermediate", video_url: "https://www.youtube.com/watch?v=SEdqd1n0cvg" },
    { name: "Bulgarian Split Squat", description: "Single leg squat with rear foot elevated", target_muscles: ["quadriceps", "gluteal"], equipment: "dumbbell", difficulty: "intermediate", video_url: "https://www.youtube.com/watch?v=2C-uNgKwPLE" },

    // Abs
    { name: "Crunches", description: "Basic abdominal crunch", target_muscles: ["abs"], equipment: "bodyweight", difficulty: "beginner", video_url: "https://www.youtube.com/watch?v=Xyd_fa5zoEU" },
    { name: "Plank", description: "Isometric core hold", target_muscles: ["abs", "obliques"], equipment: "bodyweight", difficulty: "beginner", video_url: "https://www.youtube.com/watch?v=ASdvN_XEl_c" },
    { name: "Leg Raises", description: "Hanging or lying leg raises", target_muscles: ["abs"], equipment: "bodyweight", difficulty: "intermediate", video_url: "https://www.youtube.com/watch?v=JB2oyawG9KI" },
    { name: "Russian Twist", description: "Seated rotational twist", target_muscles: ["obliques", "abs"], equipment: "bodyweight", difficulty: "beginner", video_url: "https://www.youtube.com/watch?v=wkD8rjkodUI" },
    { name: "Cable Woodchop", description: "Rotational cable pull", target_muscles: ["obliques", "abs"], equipment: "cable", difficulty: "intermediate", video_url: "https://www.youtube.com/watch?v=pAplQXk3dkU" },

    // Traps
    { name: "Shrugs", description: "Dumbbell or barbell shrugs", target_muscles: ["trapezius"], equipment: "dumbbell", difficulty: "beginner", video_url: "https://www.youtube.com/watch?v=cJRVVxmytaM" },
    { name: "Upright Row", description: "Barbell upright row", target_muscles: ["trapezius", "front-deltoids"], equipment: "barbell", difficulty: "intermediate", video_url: "https://www.youtube.com/watch?v=amCU-ziHITM" },
];

async function main() {
    console.log('⚔ Seeding exercise database...');
    await prisma.exercise.createMany({ data: exercises });
    console.log(`✓ Seeded ${exercises.length} exercises`);
}

main()
    .catch(e => { console.error(e); process.exit(1); })
    .finally(() => prisma.$disconnect());