// Events.js controls what happens in the scene

let introTriggered = false;

function updateEvents() {
    if (
        currentAnimationName === "walkup" && currentFrame > animations.walkup.end && !introTriggered
    ) {
        introTriggered = true;
        console.log("Walkup finished");
        playAnimation("revolving_lights");
        showTextbox();
    }
}