export class CustomFooter extends HTMLElement {
  constructor() {
    super();

    this._style = document.createElement("style");
  }

  updateStyle() {
    this._style.textContent = `
      footer {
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

      <footer>
        <h2>Made with 💖 by riiido</h2>
      </footer>
    `;
  }
}

customElements.define("custom-footer", CustomFooter);
