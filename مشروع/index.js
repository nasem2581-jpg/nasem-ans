// Sound player functionality
const soundButtons = document.querySelectorAll('.sound-button');

// Function to play sound
function playSound(soundPath) {
    const audio = new Audio(soundPath);
    audio.play();
}

// Function to handle button click
function handleClick(e) {
    const button = e.currentTarget;
    const sound = button.dataset.sound;
    const key = button.dataset.key;

    // Add playing class for visual feedback
    button.classList.add('playing');
    setTimeout(() => button.classList.remove('playing'), 150);

    // Play the sound
    playSound(sound);
}

// Function to handle key press
function handleKeyPress(e) {
    const key = e.key.toLowerCase();
    const button = document.querySelector(`.sound-button[data-key="${key}"]`);

    if (button) {
        // Trigger click event
        button.click();
    }
}

// Add event listeners
soundButtons.forEach(button => {
    button.addEventListener('click', handleClick);
});

document.addEventListener('keydown', handleKeyPress);

// Optional: Add keyboard focus for accessibility
soundButtons.forEach(button => {
    button.setAttribute('tabindex', '0');
    button.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            button.click();
        }
    });
});