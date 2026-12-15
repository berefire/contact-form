import { showError, clearError } from "./ui.js";
import { messagesToast } from "./constants.js";

/* ================ Event Handlers ================ */

export function handleSubmit(event, formFields, toastController) {
  event.preventDefault();

  const validationResults = formFields.map((field) => {
    const result = field.validator(field.getValue());

    if (!result.isValid) {
      showError(field.element, field.errorElement, result.errorMessage, field.ariaTargets);
    } else {
      clearError(field.element, field.errorElement, field.ariaTargets);
    }

    return result;
  });

  const firstInvalidIndex = validationResults.findIndex((result) => !result.isValid);

  if (firstInvalidIndex !== -1) {
    const field = formFields[firstInvalidIndex];
    (field.ariaTargets?.[0] ?? field.element).focus();
    return;
  }

  toastController.showToast({ ...messagesToast, returnFocus: event.submitter });


  const hasErrors = validationResults.some((result) => !result.isValid);

  if (hasErrors) return;
  toastController.showToast(messagesToast);
}

export function handleCloseToast(event, toastController) {
  event.preventDefault();
  toastController.hideToast();
}
