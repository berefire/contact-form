import {
  TOAST_DURATION,
  TOAST_TRANSITION,
} from "./constants.js";

export function showError(inputElement, messageElement, errorMessage) {
  if (!inputElement || !messageElement) {
    return;
  }

  messageElement.hidden = false;
  inputElement.classList.add("is-invalid");
  inputElement.setAttribute("aria-invalid", "true");
  messageElement.textContent = errorMessage;
}

export function clearError(inputElement, messageElement) {
  if (!inputElement || !messageElement) {
    return;
  }

  messageElement.hidden = true;
  inputElement.classList.remove("is-invalid");
  inputElement.removeAttribute("aria-invalid");
  messageElement.textContent = "";
}

export function createToastController({
  toastElement,
  announcerElement,
  closeButton,
}) {
  if (!toastElement || !announcerElement || !closeButton) {
    throw new Error("[Toast] Missing required elements.");
  }

  let autoHideId = null;
  let hideTransitionId = null;
  let returnFocusTo = null;

  const titleElement = toastElement.querySelector(".title-message");
  const descriptionElement = toastElement.querySelector(".text-message");

  function showToast({title, description, returnFocus}) {
    clearTimeout(autoHideId);
    clearTimeout(hideTransitionId);

    returnFocusTo = returnFocus ?? document.activeElement;

    titleElement.textContent = title;
    descriptionElement.textContent = description;

    announcerElement.textContent = "";

    requestAnimationFrame(() => {
      announcerElement.textContent = `${title} ${description}`;
    });

    toastElement.classList.remove("is-hidden");

    requestAnimationFrame(() => {
      toastElement.classList.add("is-visible");
      closeButton?.focus();
    });

    autoHideId = setTimeout(() => {
      hideToast();
    }, TOAST_DURATION);
  }

  function restoreFocus() {
    if(!toastElement.contains(document.activeElement)) return; 

    const canFocus = returnFocusTo && returnFocusTo.isConnected && !returnFocusTo.disabled;

    if (canFocus) {
      returnFocusTo.focus();
    } else {
      closeButton.blur();
    }
  }

  function hideToast() {
    clearTimeout(autoHideId);
    restoreFocus();

    toastElement.classList.remove("is-visible");
    hideTransitionId = setTimeout(() => {
      toastElement.classList.add("is-hidden");
    }, TOAST_TRANSITION);
  }

  return {
    showToast,
    hideToast,
  };
}
