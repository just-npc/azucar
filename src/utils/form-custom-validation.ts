export const customValidationNotesHandler = (e: Event) => {
  const input = e.currentTarget as HTMLInputElement;
  input.setCustomValidity("");

  if (input.validity.valueMissing) {
    input.setCustomValidity("Need to fill!");
    return;
  }

  if (input.validity.tooShort) {
    input.setCustomValidity("Minimum length was 6 characters");
    return;
  }

  if (input.validity.patternMismatch) {
    input.setCustomValidity(
      "Cannot start with symbol, \
      contain white space or space, and\
      special character like dollar($). "
    );
    return;
  }
};
