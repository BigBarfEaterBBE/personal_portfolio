// Animation.js draws frames to screen

// Defining src folders + # frames in each animation segment
const animations = {
    walkup: {
        end: 29,
        loop: false,
        folder: "walkup_frames"
    },
    revolving_lights: {
        end: 49,
        loop: true,
        folder: "light_frames"
    },
    battle_intro: {
        end: 90,
        loop: false,
        folder: "battle_intro_frames"
    }
};

let imagePaths = {};
const preloadedImages = {};
let currentFrame = 0;
let currentAnimation = null;
let currentAnimationName = "";
let animationInterval;
const canvas = document.getElementById('animation-canvas');
const ctx = canvas.getContext("2d");

const frameInterval = 40; // ms between each frame 40ms  = 25fps
let lastTime = null;

// Fit entire animation height + width to screen
function fitViewport() {
    // Retrieve full animation height + width
    const designWidth = document.getElementById("viewport").offsetWidth;
    const designHeight = document.getElementById("viewport").offsetHeight;

    const scale = Math.min(
        window.innerWidth / designWidth,
        window.innerHeight / designHeight
    );

    const wrapper = document.getElementById("viewport-wrapper");

    wrapper.style.transform = `scale(${scale})`;

    wrapper.style.left = `${(window.innerWidth - designWidth * scale) / 2}px`;
    wrapper.style.top = `${(window.innerHeight - designHeight * scale) / 2}px`;
}

// Automate file name generation across folders
function generateAllPaths() {
    Object.entries(animations).forEach(([name, animation]) => {
        imagePaths[name] = [];
        for (let i = 1; i <= animation.end; i++) {
            // Pad to three digits: 1 -> 001
            const frameNumber = String(i).padStart(3, '0');
            imagePaths[name].push(`assets/${animation.folder}/frame_${frameNumber}.webp`);
        }
    });
}

// Preload images into browser memory
async function preloadImages() {
    for (const [name, paths] of Object.entries(imagePaths)) {
        preloadedImages[name] = [];

        for (const path of paths) {
            const img = new Image();
            img.src = path;
            await new Promise((resolve, reject) => {
                img.onload = resolve;
                img.onerror = reject;
            });
            preloadedImages[name].push(img)
        };
    }
}

// Starts a new animation sequence
function playAnimation(name) {
    currentAnimation = animations[name]
    currentAnimationName = name
    currentFrame = 1;
    ctx.drawImage(
        preloadedImages[currentAnimationName][0],
        0,
        0
    );
}

// Loop through frames if frame interval has passed
function animate(timestamp) {
    if (lastTime == null) {
        lastTime = timestamp;
    }

    if (timestamp - lastTime >= frameInterval) {

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(
            preloadedImages[currentAnimationName][currentFrame-1], 0, 0
        );

        currentFrame++;

        updateEvents();

        // Reached end of animation sequence
        if (currentFrame > currentAnimation.end) {
            if (currentAnimation.loop) {
                // Restart animation
                currentFrame = 1; // Starting frame
            } else {
                // Stop at last frame
                currentFrame = currentAnimation.end;
            }
        }
        lastTime = timestamp;
    }

    requestAnimationFrame(animate);
}

// Start animation first animation sequence (walkup)
function startAnimation() {
    playAnimation("walkup");
    requestAnimationFrame(animate);
}

// Returns current frame of animation
function getCurrentFrame() {
    return currentFrame;
}

// Returns current animation sequence
function getCurrentAnimation() {
    return currentAnimation;
}

// Intitialize everything on load
document.addEventListener("DOMContentLoaded", async () => {
    try {
        generateAllPaths();
        await preloadImages();

        canvas.width = 976;
        canvas.height = 730;
        fitViewport();
        startAnimation();
    } catch (err) {
        console.error("Failed to load images:", err);
    }
});

window.addEventListener("resize", fitViewport);