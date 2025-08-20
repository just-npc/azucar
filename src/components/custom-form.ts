import { customValidationNotesHandler } from "../utils/form-custom-validation.js";

export class NotesForm extends HTMLElement {
  private _shadowRoot: ShadowRoot;
  private _style: HTMLStyleElement;

  constructor() {
    super();

    this._shadowRoot = this.attachShadow({ mode: "open" });
    this._style = document.createElement("style");
  }

  updateStyle() {
    this._style.textContent = `
      .form-group {
        display: grid;
        border: 3px solid black;
        padding: 2rem;
        width: 300px;
        translate: -6px -6px;
        box-shadow: 10px 10px 0 black;
        overflow: hidden;
        transition: all 0.3s ease;
      }

      .form-group:hover {
        translate: -6px;
      }

      .form-group > label {
        font-size: larger;
        font-weight: bold;
        text-align: center;
        margin-bottom: -1rem;
      }

      .form-group > input,
      .form-group > button,
      .form-group > textarea {
        display: block;
        width: 100%;
        padding: 0.5rem;
        border: 2px solid black;
        font-size: 1rem;
      }

      .form-group > button {
        width: 107%;
        cursor: pointer;
      }

      p.validation-message {
        color: red;
      }

      .form-group > input:user-invalid {
        border: 1px solid red;
      }

    `;
  }

  connectedCallback() {
    this.render();

    const form = this._shadowRoot.querySelector("form") as HTMLFormElement;
    const notesTitleInput = this._shadowRoot.querySelector(
      "#notesTitle"
    ) as HTMLInputElement;
    const notesContentTextarea = this._shadowRoot.querySelector(
      "#notesContent"
    ) as HTMLTextAreaElement;

    form.addEventListener("submit", (event: Event) => {
      event.preventDefault();
      // notesTitleInput.checkValidity();
    });

    this._notesTitleEvent(notesTitleInput);
    this._notesContentEvent(notesContentTextarea);
  }

  _notesTitleEvent(titleinput: HTMLInputElement) {
    titleinput.addEventListener("change", customValidationNotesHandler);
    titleinput.addEventListener("invalid", customValidationNotesHandler);

    titleinput.addEventListener("blur", (event: FocusEvent) => {
      const input = event.currentTarget as HTMLInputElement;
      const isValid = input.validity.valid;
      const errorMessage = input.validationMessage;

      const connectedValidationId = input.getAttribute("aria-describedby");
      const connectedValidationEl = connectedValidationId
        ? this._shadowRoot.getElementById(connectedValidationId)
        : null;

      if (connectedValidationEl && errorMessage && !isValid) {
        connectedValidationEl.innerText = errorMessage;
      } else if (connectedValidationEl) {
        connectedValidationEl.innerText = "";
      }
    });
  }

  _notesContentEvent(notesContent: HTMLTextAreaElement) {
    notesContent.addEventListener("change", customValidationNotesHandler);
    notesContent.addEventListener("invalid", customValidationNotesHandler);

    notesContent.addEventListener("blur", (event: FocusEvent) => {
      const textarea = event.currentTarget as HTMLTextAreaElement;
      const isValid = textarea.validity.valid;
      const errorMessage = textarea.validationMessage;

      const connectedValidationId = textarea.getAttribute("aria-describedby");
      const connectedValidationEl = connectedValidationId
        ? this._shadowRoot.getElementById(connectedValidationId)
        : null;

      if (connectedValidationEl && errorMessage && !isValid) {
        connectedValidationEl.innerText = errorMessage;
      } else if (connectedValidationEl) {
        connectedValidationEl.innerText = "";
      }
    });
  }

  private render() {
    this.updateStyle();

    this._shadowRoot.innerHTML = `
      ${this._style.outerHTML}

      <form autocomplete="off">
      <div class="form-group">
        <label for="notesTitle">Notes Title</label>
        <br>
        <input type="text" id="notesTitle" minlength="6" pattern="^(?![_.])(?!.*[_.]{2})[a-zA-Z0-9._]+(?<![_.])$"
          aria-describedby="notesTitleValidation" required>
        <p id="notesTitleValidation" class="validation-message" aria-live="polite"></p>

        <label for="notesContent">Notes Content</label>
        <br>
        <textarea id="notesContent" minlength="6" aria-describedby="notesContentValidation" required></textarea>
        <p id="notesContentValidation" class="validation-message" aria-live="polite"></p>
        <button type="submit" class="btn">Add Notes</button>
      </div>
    </form>
    `;
  }
}

customElements.define("custom-form", NotesForm);
