// Keep demo RSVP data in the browser; never send it anywhere.
(() => {
  'use strict';

  const form = document.getElementById('rsvp-form');
  if (!form) return;

  const thankYouPanel = document.getElementById('rsvp-thanks');
  const regretsPanel = document.getElementById('rsvp-regrets');
  const guestCountField = document.getElementById('rsvp-guests-field');
  const guestCountInput = document.getElementById('rsvp-guests');
  const nameInput = document.getElementById('rsvp-name');
  const phoneInput = document.getElementById('rsvp-phone');
  const messageInput = document.getElementById('rsvp-message');
  const submitButton = document.getElementById('rsvp-send');
  const submitLabel = document.getElementById('rsvp-send-label');
  const choiceButtons = Array.from(form.querySelectorAll('.rsvp__choice'));

  function isAttending() {
    return choiceButtons[0].getAttribute('aria-pressed') === 'true';
  }

  function updateChoice(selectedButton) {
    choiceButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button === selectedButton));
    });

    const attending = selectedButton === choiceButtons[0];
    guestCountField.hidden = !attending;
    guestCountInput.disabled = !attending;
    submitLabel.textContent = attending ? 'Send RSVP' : 'Send my regrets';
  }

  function clampGuestCount(value) {
    const minimum = Number(guestCountInput.min) || 1;
    const maximum = Number(guestCountInput.max) || 10;
    const parsedValue = Math.round(Number(value));
    return Math.min(maximum, Math.max(minimum, parsedValue || minimum));
  }

  choiceButtons.forEach((button) => {
    button.addEventListener('click', () => updateChoice(button));
  });

  form.querySelectorAll('.rsvp__step').forEach((button) => {
    button.addEventListener('click', () => {
      const step = Number(button.dataset.step) || 0;
      guestCountInput.value = clampGuestCount(Number(guestCountInput.value) + step);
    });
  });

  guestCountInput.addEventListener('change', () => {
    guestCountInput.value = clampGuestCount(guestCountInput.value);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const attending = isAttending();
    const reply = {
      fullName: nameInput.value.trim(),
      phoneNumber: phoneInput.value.trim(),
      attendingStatus: attending ? 'Joyfully accept' : 'Regretfully decline',
      numberOfGuests: attending ? clampGuestCount(guestCountInput.value) : 0,
      message: messageInput.value.trim(),
      timestamp: new Date().toLocaleString()
    };

    submitButton.disabled = true;
    submitLabel.textContent = 'Sending…';
    console.info('RSVP (sample, not sent anywhere):', reply);

    window.setTimeout(() => {
      const guestName = reply.fullName.split(/\s+/)[0] || 'friend';
      const targetPanel = attending ? thankYouPanel : regretsPanel;

      targetPanel.querySelectorAll('[data-guest]').forEach((guestElement) => {
        guestElement.textContent = guestName;
      });

      nameInput.value = '';
      phoneInput.value = '';
      messageInput.value = '';
      form.hidden = true;
      targetPanel.hidden = false;
      targetPanel.focus({ preventScroll: true });
      submitButton.disabled = false;
      submitLabel.textContent = isAttending() ? 'Send RSVP' : 'Send my regrets';
    }, 600);
  });

  document.querySelectorAll('.rsvp__again').forEach((button) => {
    button.addEventListener('click', () => {
      thankYouPanel.hidden = true;
      regretsPanel.hidden = true;
      form.hidden = false;
      nameInput.focus();
    });
  });

  updateChoice(choiceButtons.find((button) => button.getAttribute('aria-pressed') === 'true') || choiceButtons[0]);
})();
