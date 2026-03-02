export const OFFLINE_DRILLS = [
    {
        id: 'earthquake_guide',
        title: 'Earthquake: Drop, Cover, Hold On',
        description: 'Learn the life-saving protocol for immediate earthquake response.',
        category: 'EMERGENCY',
        difficulty: 'Basic',
        steps: [
            {
                id: 1,
                title: 'DROP!',
                description: 'Drop down onto your hands and knees. This position protects you from being knocked over and allows you to stay low and move if necessary.',
                animation: 'shake-screen',
                tip: 'If you have mobility issues, stay in your chair and protect your head.'
            },
            {
                id: 2,
                title: 'COVER!',
                description: 'Take cover under a sturdy desk or table. Cover your head and neck with one arm and hand.',
                animation: 'hide-under',
                tip: 'If no shelter is nearby, crawl next to an interior wall (away from windows).'
            },
            {
                id: 3,
                title: 'HOLD ON!',
                description: 'Hold on to your shelter until the shaking stops. If your shelter moves, move with it.',
                animation: 'hold-tight',
                tip: 'Stay indoors! Do not run outside during the shaking.'
            },
            {
                id: 4,
                title: 'EVACUATE',
                description: 'Once the shaking stops, use stairs (not elevators) to move to an open area away from buildings.',
                animation: 'exit-slowly',
                tip: 'Watch out for falling debris and downed power lines.'
            }
        ]
    },
    {
        id: 'fire_guide',
        title: 'Fire: Get Low and Go',
        description: 'How to safely evacuate a smoke-filled building.',
        category: 'EVACUATION',
        difficulty: 'Intermediate',
        steps: [
            {
                id: 1,
                title: 'TEST DOORS',
                description: 'Before opening any door, use the back of your hand to feel the door and handle for heat.',
                animation: 'touch-door',
                tip: 'If it is hot, do not open it. Use your second exit.'
            },
            {
                id: 2,
                title: 'STAY LOW',
                description: 'Smoke and toxic gases rise. Smoke is most dangerous; stay under it where the air is cleaner.',
                animation: 'crawl-low',
                tip: 'Crawl on your hands and knees towards the exit.'
            },
            {
                id: 3,
                title: 'STOP, DROP, ROLL',
                description: 'If your clothes catch fire, do not run! Stop immediately, drop to the ground, and roll to smother flames.',
                animation: 'stop-drop-roll',
                tip: 'Cover your face with your hands while rolling.'
            }
        ]
    },
    {
        id: 'mesh_guide',
        title: 'Mesh SOS Deployment',
        description: 'Optimizing Node A, B, and C for maximum range in a disaster.',
        category: 'TECHNICAL',
        difficulty: 'Advanced',
        steps: [
            {
                id: 1,
                title: 'NODE A (MINEX)',
                description: 'Deploy Node A at the highest point of the command center to act as the primary relay.',
                animation: 'deploy-high',
                tip: 'Avoid placing near large metal structures.'
            },
            {
                id: 2,
                title: 'NODE B & C',
                description: 'Spread Node B and C in a triangular pattern to cover maximum perimeter.',
                animation: 'form-triangle',
                tip: 'Maintain "Line of Sight" between nodes for best signal.'
            },
            {
                id: 3,
                title: 'GATEWAY SYNC',
                description: 'Check the Master Gateway to ensure all nodes are GREEN in the Neural Mesh view.',
                animation: 'pulse-green',
                tip: 'If distance shows ---, reposition closer to the relay.'
            }
        ]
    }
];
