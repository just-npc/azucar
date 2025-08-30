export class CustomHeader extends HTMLElement {
  constructor() {
    super();

    this._style = document.createElement("style");
  }

  updateStyle() {
    this._style.textContent = `
      header {
        text-align: center;
        padding: 1rem;
        background: #343a40;
        color: white;
        border-radius: 8px;
        margin-bottom: 1rem;
      }
    `;
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.updateStyle();

    this.innerHTML = `
      ${this._style.outerHTML}

      <header>
        <h2>Notes App</h2>
      </header>
    `;
  }
}

customElements.define("custom-header", CustomHeader);
