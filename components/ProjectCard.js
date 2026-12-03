export default class ProjectCard {
  #title;
  #description;
  #tags;
  #url;
  #image;
  #templateSelector;

  constructor({ title, description, tags = [], url = "", image = "" }, templateSelector) {
    this.#title = title;
    this.#description = description;
    this.#tags = tags;
    this.#url = url;
    this.#image = image;
    this.#templateSelector = templateSelector;
  }

  #getTemplate() {
    return document
      .querySelector(this.#templateSelector)
      .content.querySelector(".project")
      .cloneNode(true);
  }

  #renderCover(cover) {
    if (this.#image) {
      cover.style.backgroundImage = `url("${this.#image}")`;
      cover.setAttribute("role", "img");
      cover.setAttribute("aria-label", this.#title);
    } else {
      cover.textContent = this.#title.charAt(0);
      cover.setAttribute("aria-hidden", "true");
    }
  }

  #renderTags(list) {
    this.#tags.forEach((tag) => {
      const item = document.createElement("li");
      item.className = "project__tag";
      item.textContent = tag;
      list.append(item);
    });
  }

  #renderLink(link) {
    if (this.#url) {
      link.href = this.#url;
    } else {
      link.hidden = true;
    }
  }

  generateCard() {
    const element = this.#getTemplate();
    element.querySelector(".project__title").textContent = this.#title;
    element.querySelector(".project__text").textContent = this.#description;
    this.#renderCover(element.querySelector(".project__cover"));
    this.#renderTags(element.querySelector(".project__tags"));
    this.#renderLink(element.querySelector(".project__link"));
    return element;
  }
}
