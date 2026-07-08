// Dialogue.js controls textboxes + text

const textbox = document.getElementById("textbox-bg")

function showTextbox() {
    // Shows textbox background image
    textbox.classList.remove('hidden');
}

function hideTextbox() {
    // Shows textbox background image
    textbox.classList.add('hidden');
}