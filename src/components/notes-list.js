export class NotesList extends HTMLElement {
  constructor() {
    super();
    this._notesList = [];
    this._style = document.createElement("style");
  }

  setNotesList(value) {
    if (Array.isArray(value)) {
      this._notesList = value;
    } else {
      this._notesList = [...this._notesList, value];
    }

    this.render();
  }

  updateStyle() {
    this._style.textContent = `
      ${this.localName} {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 1rem;
      }
    `;
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.updateStyle();

    console.log("cek data:", this._notesList);

    const notesItemElements = this._notesList.map((item) => {
      const notes = document.createElement("notes-item");
      notes.setNotes(item);
      return notes;
    });

    this.innerHTML = "";
    this.append(this._style, ...notesItemElements);
  }
}

customElements.define("notes-list", NotesList);
