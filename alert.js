// alert.js - Detect portrait orientation and warn mobile users
let hasAlertedPortrait = false;

function checkOrientation() {
    if (window.innerHeight > window.innerWidth && !hasAlertedPortrait) {
        alert("Please rotate your device to landscape mode, otherwise it may affect your gameplay experience.");
        hasAlertedPortrait = true;
    } else if (window.innerWidth >= window.innerHeight) {
        hasAlertedPortrait = false;
    }
}

window.addEventListener('load', checkOrientation);
window.addEventListener('resize', checkOrientation);