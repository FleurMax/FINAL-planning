# Raw Planning Data

## GAME TEAM PLANNING

### Functional Planning
* Menu Finalization: We need to finish the main menu. This includes completing the 'Shop', adding a 'Map' so the patient can track their location within the archipelago, and implementing a functional 'Quit' button to exit the game.
* Ghost Avatar Implementation: We will introduce a 'ghost avatar'. This character will serve as a guide to walk the patient through the storyline and provide additional explanations when needed.
* Exercise Tutorial: We will create a brief, clear tutorial to explain the physical exercises that need to be performed during gameplay.
* Visualizing Poor Performance: We want to make major errors or low performance scores more obvious to the player. For example, by triggering alarms inside the submarine if the performance score drops too low.
* Game Integration & New Content: We still need to connect all the individual mini-games together into one cohesive overarching experience. Additionally, the last mini-game (the "Octopus Game") is currently in active development and needs to be finished.
* Cosmetics & Skins: We are currently in the process of sourcing and selecting skins for the player avatars. The custom skins for the submarine, however, are already finished and ready for implementation.

### Testing Strategy
To ensure a stable experience, we have divided our testing strategy into two parts:
* Automated Testing (GUT): We will use the GUT (Godot Unit Test) framework to handle all our Unit Tests and Integration Tests. This is an easy to use plug-in for Godot. This will cover the core logic of the game.
* Manual Testing: To spot major visual glitches, test physics, and evaluate the overall "game feel", we will rely on manual playtesting.

---

## AI TEAM PLANNING

### Planning for what needs to be finished on the AI team this last week:
- Spoken feedback needs to be integrated into the games. The feedback itself is already created, but integration isn't.
- Test code is still missing for the validation and evaluation.
- Correctly selecting the frames that need to be considered for the evaluation still needs some work. Because frames that are not part of the asked movement should not be considered for the exercise evaluation.
- Issue flags need to be matched with the incorrect performance labels to supply the correct feedback. Right now we are able to detect certain joint angles to be off the perfect execution. But combinations of these small errors should be made to detect the mistakes a patient is making. Based on these mistakes, the correct feedback can be played.
- Post-session analysis has not been worked on, so we still need to determine the data patterns that the users will be able to see after a session, and this will also have to be linked with the frontend.
- Re-investigate how we lower the framerate of frames used for evaluation. Also keeping in mind that certain cameras use a different frame rate.

### Planning for the testing:
- Unit tests are being written as we write the code. Some parts of code have not received testing, but will do so the coming week.
- This week we are working on the integration testing. Videos have been created by a different person than the one who created the videos on which the system is based. Using these videos the integration tests will be completed the following week.

---

## WEB TEAM PLANNING

### Functional planning:
A patient can download the EasyPhysi application on the webpage of the parent account.
The parent needs to be able to inspect the current phase of the program. They should see an overview of the child.

### Next steps:
1. Finalize the recommendation controller for the physiotherapist
2. Finalize the AI performance summary

### Testing:
1. Add more integration tests to the frontend, as coverage is currently a bit low.
2. Test out the components I still have to create.
