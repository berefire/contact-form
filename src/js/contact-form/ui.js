import {
  TOAST_DURATION,
} from "./constants.js";

export function showError(inputElement, messageElement, errorMessage, ariaTargets = [inputElement]) {
  if (!inputElement || !messageElement) {
    return;
  }

  messageElement.hidden = false;
  inputElement.classList.add("is-invalid");
  ariaTargets.forEach((target) => target.setAttribute("aria-invalid", "true"));
  messageElement.textContent = errorMessage;
}

export function clearError(inputElement, messageElement, ariaTargets = [inputElement]) {
  if (!inputElement || !messageElement) {
    return;
  }

  messageElement.hidden = true;
  inputElement.classList.remove("is-invalid");
  ariaTargets.forEach((target) => target.removeAttribute("aria-invalid"));
  messageElement.textContent = "";
}

export function showGroupError(groupElement, inputs, messageElement, errorMessage) {
  if (!groupElement || !messageElement) return;

  groupElement.classList.add("is-invalid"); // visual style stays on the group
  inputs.forEach((input) => input.setAttribute("aria-invalid", "true")); // a11y on each radio

  messageElement.hidden = false;
  messageElement.textContent = errorMessage;
}

export function clearGroupError(groupElement, inputs, messageElement) {
  if (!groupElement || !messageElement) return;

  groupElement.classList.remove("is-invalid");
  inputs.forEach((input) => input.removeAttribute("aria-invalid"));

  messageElement.hidden = true;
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
  let returnFocusTo = null;

  const titleElement = toastElement.querySelector(".title-message");
  const descriptionElement = toastElement.querySelector(".text-message");

  function showToast({title, description, returnFocus}) {
    clearTimeout(autoHideId);

    returnFocusTo = returnFocus ?? document.activeElement;

    titleElement.textContent = title;
    descriptionElement.textContent = description;

    announcerElement.textContent = "";

    requestAnimationFrame(() => {
      announcerElement.textContent = `${title} ${description}`;
    });

    toastElement.classList.add("is-visible");
    closeButton.focus();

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
  }

  return {
    showToast,
    hideToast,
  };
}
