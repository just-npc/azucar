export class NotesItem extends HTMLElement {
  constructor() {
    super();

    this._notes = {
      id: "notes-10b-apcbapcb",
      title: "NEED_TITLE",
      body: "NEED_CONTENT_BODY",
      createdAt: "25-08-2025",
      archived: false,
    };

    this._style = document.createElement("style");
  }

  setNotes(value) {
    this._notes["id"] = value.id;
    this._notes["title"] = value.title;
    this._notes["body"] = value.body;
    this._notes["createdAt"] = value.createdAt;
    this._notes["archived"] = value.archived;

    this.render();
  }

  connectedCallback() {
    this.render();
  }

  updateStyle() {
    this._style.textContent = `
      .notes-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 1rem;
      }

      .note-card {
        background: white;
        padding: 1rem;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        display: flex;
        flex-direction: column;
      }

      .note-card h3 {
        margin-bottom: 0.5rem;
        color: #007bff;
      }

      .note-card p {
        flex: 1;
      }

      
      @media (max-width: 768px) {
        notes-item {
          grid-template-columns: 1fr;
        }
      }
    `;
  }

  render() {
    this.updateStyle();

    this.innerHTML = `
      ${this._style.outerHTML}

      <div data-noteid=${this._notes["id"]} class="note-card">
        <h3 class="notes-title">${this._notes["title"]}</h3>
        <h5 class="notes-createdAt">${this._notes["createdAt"]}</h5>
        <p class="notes-body">${this._notes["body"]}</p>
      </div>
    `;
  }
}

customElements.define("notes-item", NotesItem);
