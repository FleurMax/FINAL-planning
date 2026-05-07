export const planningData = {
    game: {
        name: "Game Team",
        color: "#3b82f6", // Blue
        sections: [
            {
                title: "Functional Planning",
                tasks: [
                    {
                        id: "g1",
                        title: "Menu Finalization",
                        short: "Complete Shop, Map, and Quit button.",
                        full: "Menu Finalization: We need to finish the main menu. This includes completing the 'Shop', adding a 'Map' so the patient can track their location within the archipelago, and implementing a functional 'Quit' button to exit the game.",
                        status: "in-progress"
                    },
                    {
                        id: "g2",
                        title: "Ghost Avatar",
                        short: "Introduce Character Guide.",
                        full: "Ghost Avatar Implementation: We will introduce a 'ghost avatar'. This character will serve as a guide to walk the patient through the storyline and provide additional explanations when needed.",
                        status: "planned"
                    },
                    {
                        id: "g3",
                        title: "Exercise Tutorial",
                        short: "Create clear physical exercise tutorials.",
                        full: "Exercise Tutorial: We will create a brief, clear tutorial to explain the physical exercises that need to be performed during gameplay.",
                        status: "planned"
                    },
                    {
                        id: "g4",
                        title: "Poor Performance Visualization",
                        short: "Trigger alarms for low performance.",
                        full: "Visualizing Poor Performance: We want to make major errors or low performance scores more obvious to the player. For example, by triggering alarms inside the submarine if the performance score drops too low.",
                        status: "planned"
                    },
                    {
                        id: "g5",
                        title: "Game Integration",
                        short: "Connect mini-games and finish Octopus Game.",
                        full: "Game Integration & New Content: We still need to connect all the individual mini-games together into one cohesive overarching experience. Additionally, the last mini-game (the \"Octopus Game\") is currently in active development and needs to be finished.",
                        status: "in-progress"
                    },
                    {
                        id: "g6",
                        title: "Cosmetics & Skins",
                        short: "Select avatar skins (Submarine skins done).",
                        full: "Cosmetics & Skins: We are currently in the process of sourcing and selecting skins for the player avatars. The custom skins for the submarine, however, are already finished and ready for implementation.",
                        status: "in-progress"
                    }
                ]
            },
            {
                title: "Testing Strategy",
                tasks: [
                    {
                        id: "g7",
                        title: "Automated Testing (GUT)",
                        short: "Unit and Integration tests via GUT plugin.",
                        full: "To ensure a stable experience, we have divided our testing strategy into two parts: Automated Testing (GUT): We will use the GUT (Godot Unit Test) framework to handle all our Unit Tests and Integration Tests. This is an easy to use plug-in for Godot. This will cover the core logic of the game.",
                        status: "active"
                    },
                    {
                        id: "g8",
                        title: "Manual Testing",
                        short: "Evaluate visual glitches and 'game feel'.",
                        full: "Manual Testing: To spot major visual glitches, test physics, and evaluate the overall \"game feel\", we will rely on manual playtesting.",
                        status: "active"
                    }
                ]
            }
        ]
    },
    ai: {
        name: "AI Team",
        color: "#10b981", // Green
        sections: [
            {
                title: "Planning for what needs to be finished",
                tasks: [
                    {
                        id: "a1",
                        title: "Spoken Feedback",
                        short: "Integrate feedback into games.",
                        full: "Spoken feedback needs to be integrated into the games. The feedback itself is already created, but integration isn't.",
                        status: "todo"
                    },
                    {
                        id: "a2",
                        title: "Validation Test Code",
                        short: "Missing test code for validation/evaluation.",
                        full: "Test code is still missing for the validation and evaluation.",
                        status: "todo"
                    },
                    {
                        id: "a3",
                        title: "Frame Selection Logic",
                        short: "Select frames only for asked movements.",
                        full: "Correctly selecting the frames that need to be considered for the evaluation still needs some work. Because frames that are not part of the asked movement should not be considered for the exercise evaluation.",
                        status: "in-progress"
                    },
                    {
                        id: "a4",
                        title: "Issue Flag Matching",
                        short: "Match flags with labels for feedback.",
                        full: "Issue flags need to be matched with the incorrect performance labels to supply the correct feedback. Right now we are able to detect certain joint angles to be off the perfect execution. But combinations of these small errors should be made to detect the mistakes a patient is making. Based on these mistakes, the correct feedback can be played.",
                        status: "in-progress"
                    },
                    {
                        id: "a5",
                        title: "Post-session Analysis",
                        short: "Determine data patterns and link to frontend.",
                        full: "Post-session analysis has not been worked on, so we still need to determine the data patterns that the users will be able to see after a session, and this will also have to be linked with the frontend.",
                        status: "todo"
                    },
                    {
                        id: "a6",
                        title: "Framerate Re-investigation",
                        short: "Lower framerate for evaluation frames.",
                        full: "Re-investigate how we lower the framerate of frames used for evaluation. Also keeping in mind that certain cameras use a different frame rate.",
                        status: "todo"
                    }
                ]
            },
            {
                title: "Planning for the testing",
                tasks: [
                    {
                        id: "a7",
                        title: "Unit Tests",
                        short: "Continuous writing of unit tests.",
                        full: "Unit tests are being written as we write the code. Some parts of code have not received testing, but will do so the coming week.",
                        status: "active"
                    },
                    {
                        id: "a8",
                        title: "Integration Testing",
                        short: "Validation using external video set.",
                        full: "This week we are working on the integration testing. Videos have been created by a different person than the one who created the videos on which the system is based. Using these videos the integration tests will be completed the following week.",
                        status: "in-progress"
                    }
                ]
            }
        ]
    },
    web: {
        name: "Web Team",
        color: "#8b5cf6", // Purple
        sections: [
            {
                title: "Functional Planning",
                tasks: [
                    {
                        id: "w1",
                        title: "Application Downloads",
                        short: "Enable app download on parent page.",
                        full: "A patient can download the EasyPhysi application on the webpage of the parent account.",
                        status: "planned"
                    },
                    {
                        id: "w2",
                        title: "Program Inspection",
                        short: "Parent view of child's phase overview.",
                        full: "The parent needs to be able to inspect the current phase of the program. They should see an overview of the child.",
                        status: "planned"
                    }
                ]
            },
            {
                title: "Next Steps",
                tasks: [
                    {
                        id: "w3",
                        title: "Recommendation Controller",
                        short: "Finalize physiotherapist controller.",
                        full: "1. Finalize the recommendation controller for the physiotherapist",
                        status: "in-progress"
                    },
                    {
                        id: "w4",
                        title: "AI Performance Summary",
                        short: "Finalize performance summary view.",
                        full: "2. Finalize the AI performance summary",
                        status: "in-progress"
                    }
                ]
            },
            {
                title: "Testing",
                tasks: [
                    {
                        id: "w5",
                        title: "Frontend Integration Tests",
                        short: "Increase coverage for components.",
                        full: "1. Add more integration tests to the frontend, as coverage is currently a bit low.",
                        status: "todo"
                    },
                    {
                        id: "w6",
                        title: "Component Testing",
                        short: "Test new custom components.",
                        full: "2. Test out the components I still have to create.",
                        status: "todo"
                    }
                ]
            }
        ]
    }
};
