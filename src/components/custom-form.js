import { customValidationNotesHandler } from "../utils/form-custom-validation.js";
import { notesData } from "../utils/notes-data.js";
export class CustomForm extends HTMLElement {
  // _shadowRoot;
  // _style;
  constructor() {
    super();
    this._shadowRoot = this.attachShadow({ mode: "open" });
    this._style = document.createElement("style");
  }

  updateStyle() {
    this._style.textContent = `
      form {
        width: 100%;
        display: grid;
        gap: 1rem;
        justify-content: center;
      }

      .form-group {
        display: grid;
        gap: 0.20rem;
        margin: 0 auto;
        border: 3px solid black;
        padding: 1.5rem;
        max-width: 400px;
        translate: -6px -6px;
        box-shadow: 10px 10px 0 black;
        background: #fff;
        transition: all 0.3s ease;
      }

      .form-group:hover {
        translate: -6px;
      }

      .form-group > label {
        font-size: 1rem;
        font-weight: bold;
        text-align: center;
        margin-bottom: -1rem;
      }

      .form-group > input,
      .form-group > textarea,
      .form-group > button {
        width: 93%;
        padding: 0.6rem;
        font-size: 1rem;
        border: 2px solid black;
        border-radius: 4px;
        outline: none;
        resize: vertical;
      }

      .form-group > input:focus,
      .form-group > textarea:focus {
        border-color: dodgerblue;
        box-shadow: 0 0 0 2px rgba(30, 144, 255, 0.3);
      }

      .form-group > button {
        width: 102%;
        background: dodgerblue;
        color: white;
        cursor: pointer;
        font-weight: bold;
        transition: background 0.2s ease;
        margin-top: 1rem;
      }

      .form-group > button:hover {
        background: royalblue;
      }

      p.validation-message {
        font-size: 0.9rem;
        color: red;
        margin: -0.5rem 0 0 0;
      }
    `;
  }

  connectedCallback() {
    this.render();

    const form = this._shadowRoot.querySelector("form");
    const notesTitleInput = this._shadowRoot.querySelector("#notesTitle");
    const notesContentTextarea =
      this._shadowRoot.querySelector("#notesContent");
    const submitBtn = this._shadowRoot.getElementById("submit-btn");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const id = this._generateId();
      const title = notesTitleInput.value;
      const body = notesContentTextarea.value;
      const createdAt = new Date().toISOString();
      const archived = false;
      const notesObject = {
        id,
        title,
        body,
        createdAt,
        archived,
      };
      console.log(notesObject);

      const notesListEl = document.querySelector("notes-list");
      notesListEl.setNotesList(notesObject);
      notesData.push(notesObject);
      console.log(notesListEl);

      form.reset();
    });
    this._notesTitleEvent(notesTitleInput);
    this._notesContentEvent(notesContentTextarea);
  }

  _notesTitleEvent(titleinput) {
    titleinput.addEventListener("change", customValidationNotesHandler);
    titleinput.addEventListener("invalid", customValidationNotesHandler);
    titleinput.addEventListener("blur", (event) => {
      const input = event.currentTarget;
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

  _notesContentEvent(notesContent) {
    notesContent.addEventListener("change", customValidationNotesHandler);
    notesContent.addEventListener("invalid", customValidationNotesHandler);
    notesContent.addEventListener("blur", (event) => {
      const textarea = event.currentTarget;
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

  _generateId() {
    const array = new Uint8Array(8);
    crypto.getRandomValues(array);

    const randomStr = Array.from(array, (b) => b.toString(36)).join("");

    const part1 = randomStr.substring(0, 2);
    const part2 = randomStr.substring(2, 7);
    const part3 = randomStr.substring(7, 12);

    return `notes-${part1}-${part2}`;
  }

  render() {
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
        <button id="submit-btn" type="submit" class="btn">Add Notes</button>
      </div>
    </form>
    `;
  }
}
customElements.define("custom-form", CustomForm);
