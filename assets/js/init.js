// Enable the CSS animation styles when JavaScript is active.
document.documentElement.classList.add('js');

// Prevent accidental text selection, copying, dragging, and image saving.
document.addEventListener('dragstart', function(event) {
  event.preventDefault();
});

document.addEventListener('contextmenu', function(event) {
  event.preventDefault();
});

document.addEventListener('selectstart', function(event) {
  event.preventDefault();
});

document.addEventListener('copy', function(event) {
  event.preventDefault();
});

document.addEventListener('cut', function(event) {
  event.preventDefault();
});
