import { products } from "./shop.js";
import { categories, patterns, projects, site } from "./content.js";

function element(tag, className, label) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (label) node.textContent = label;
  return node;
}

function photo(photoData, label = "Project photo pending") {
  const placeholder = element("span", "photo placeholder");
  placeholder.append(element("span", "photo-label", label));
  if (!photoData) return placeholder;

  const image = element("img", "photo");
  image.alt = photoData.alt;
  image.loading = "lazy";
  image.decoding = "async";
  image.addEventListener("error", () => image.replaceWith(placeholder), { once: true });
  image.src = photoData.src;
  return image;
}

document.querySelectorAll("[data-instagram]").forEach((link) => {
  link.href = site.instagram;
});
if (site.email) {
  const email = document.querySelector("#email");
  email.href = `mailto:${site.email}`;
  email.hidden = false;
  document.querySelector("#contact-copy").textContent =
    "Have a question about a creation or an idea for a collaboration? Reach out by email or Instagram.";
}
if (site.logo) {
  const logo = element("img", "logo");
  logo.alt = "";
  logo.width = 65;
  logo.height = 65;
  logo.addEventListener("error", () => logo.remove(), { once: true });
  logo.src = site.logo;
  document.querySelector("[data-brand]").prepend(logo);
}
if (site.favicon) {
  const favicon = element("link");
  favicon.rel = "icon";
  favicon.href = site.favicon;
  document.head.append(favicon);
}

const gallery = document.querySelector("#gallery");
const filters = document.querySelector("#filters");
const dialog = document.querySelector("#project");
let openingControl;

function openProject(project, control) {
  openingControl = control;
  const content = document.querySelector("#project-content");
  const heading = element("h2", "", project.title);
  heading.id = "project-title";
  const photos = element("div", "detail-photos");
  photos.append(...(project.photos.length
    ? project.photos.map((item) => photo(item))
    : [photo(null, "Overview photo pending"), photo(null, "Detail photo pending")]));
  const inquiry = element("a", "button", "Inquire about this project");
  inquiry.href = site.email
    ? `mailto:${site.email}?subject=${encodeURIComponent(project.title)}`
    : site.instagram;
  if (!site.email) inquiry.textContent = "Inquire on Instagram";
  content.replaceChildren(element("p", "eyebrow", categories[project.category]), heading, photos,
    element("p", "", project.description));
  if (project.materials) {
    content.append(element("h3", "", "Materials"), element("p", "", project.materials));
  }
  if (project.notes) {
    content.append(element("h3", "", "Process notes"), element("p", "", project.notes));
  }
  content.append(inquiry);
  dialog.showModal();
}

dialog.addEventListener("close", () => openingControl?.focus());

function renderGallery(category) {
  const shown = projects.filter((project) => category === "all" || project.category === category);
  gallery.replaceChildren(...shown.map((project) => {
    const card = element("article", `card ${project.category}`);
    const button = element("button", "project-link");
    button.type = "button";
    button.append(photo(project.photos[0]), element("span", "card-copy"));
    const copy = button.lastElementChild;
    copy.append(element("span", "eyebrow", categories[project.category]),
      element("span", "card-title", project.title));
    button.addEventListener("click", () => openProject(project, button));
    card.append(button);
    return card;
  }));
  document.querySelector("#results").textContent = `${shown.length} creations shown.`;
}

for (const [id, label] of [["all", "All creations"], ...Object.entries(categories)]) {
  const button = element("button", "filter", label);
  button.type = "button";
  button.setAttribute("aria-pressed", String(id === "all"));
  button.addEventListener("click", () => {
    for (const filter of filters.children) {
      filter.setAttribute("aria-pressed", String(filter === button));
    }
    renderGallery(id);
  });
  filters.append(button);
}
renderGallery("all");

for (const pattern of patterns) {
  const row = element("article", "pattern");
  const project = projects.find(({ id }) => id === pattern.projectId);
  const text = element("div", "pattern-copy");
  text.append(element("h3", "", pattern.title), element("p", "", pattern.description));
  const measurements = element("dl", "measurements");
  for (const [label, value] of pattern.measurements ?? []) {
    const pair = element("div");
    pair.append(element("dt", "", label), element("dd", "", value));
    measurements.append(pair);
  }
  if (measurements.children.length) text.append(measurements);
  if (pattern.notes) text.append(element("p", "fine", pattern.notes));
  if (pattern.pdf) {
    const link = element("a", "button", "Download the PDF");
    link.href = pattern.pdf;
    link.download = "";
    text.append(link);
  } else {
    text.append(element("p", "pending", "PDF pending final testing and verification"));
  }
  row.append(photo(project?.photos[0], "Pattern preview photo pending"), text);
  document.querySelector("#pattern-list").append(row);
}

for (const kind of ["digital", "physical"]) {
  const group = document.querySelector(`#shop-${kind}`);
  const cards = [];
  for (const product of products.filter((entry) => entry.kind === kind)) {
    let checkout;
    try {
      checkout = new URL(product.checkoutUrl);
    } catch {
      continue;
    }
    if (checkout.protocol !== "https:" || !product.title || !product.price) continue;

    const card = element("article", "card shop-card");
    if (product.photo) card.append(photo(product.photo));
    card.append(element("h4", "card-title", product.title), element("p", "", product.price));
    if (product.description) card.append(element("p", "", product.description));
    if (product.delivery) card.append(element("p", "fine", product.delivery));
    const link = element("a", "button", `Buy ${product.title}`);
    link.href = checkout.href;
    card.append(link);
    cards.push(card);
  }
  if (cards.length) group.replaceChildren(...cards);
}
