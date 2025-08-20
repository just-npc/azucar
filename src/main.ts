import { customValidationNotesHandler } from "./utils/form-custom-validation.js";
import "./components/index.js";

const halo: string = "Hello, World!";
const azucar: string = "azucar";
console.log(halo);
console.log(azucar);

// const form = document.querySelector("form") as HTMLFormElement;
// const notesTitleInput = form.elements.namedItem(
//   "notesTitle"
// ) as HTMLInputElement;
// const notesContentTextarea = form.elements.namedItem(
//   "notesContent"
// ) as HTMLTextAreaElement;

// form.addEventListener("submit", (event: Event) => {
//   event.preventDefault();
//   // notesTitleInput.checkValidity();
// });

// notesTitleInput.addEventListener("change", customValidationNotesHandler);
// notesTitleInput.addEventListener("invalid", customValidationNotesHandler);

// notesTitleInput.addEventListener("blur", (event: FocusEvent) => {
//   const input = event.currentTarget as HTMLInputElement;
//   const isValid = input.validity.valid;
//   const errorMessage = input.validationMessage;

//   const connectedValidationId = input.getAttribute("aria-describedby");
//   const connectedValidationEl = connectedValidationId
//     ? document.getElementById(connectedValidationId)
//     : null;

//   if (connectedValidationEl && errorMessage && !isValid) {
//     connectedValidationEl.innerText = errorMessage;
//   } else if (connectedValidationEl) {
//     connectedValidationEl.innerText = "";
//   }
// });

// notesContentTextarea.addEventListener("change", customValidationNotesHandler);
// notesContentTextarea.addEventListener("invalid", customValidationNotesHandler);

// notesContentTextarea.addEventListener("blur", (event: FocusEvent) => {
//   const textarea = event.currentTarget as HTMLTextAreaElement;
//   const isValid = textarea.validity.valid;
//   const errorMessage = textarea.validationMessage;

//   const connectedValidationId = textarea.getAttribute("aria-describedby");
//   const connectedValidationEl = connectedValidationId
//     ? document.getElementById(connectedValidationId)
//     : null;

//   if (connectedValidationEl && errorMessage && !isValid) {
//     connectedValidationEl.innerText = errorMessage;
//   } else if (connectedValidationEl) {
//     connectedValidationEl.innerText = "";
//   }
// });
