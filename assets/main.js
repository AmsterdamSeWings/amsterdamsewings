import { categories as englishCategories, patterns as englishPatterns, projects as englishProjects, site } from "./content.js";
import * as dutch from "./content-nl.js";

const isDutch = document.documentElement.lang === "nl";
const categories = isDutch ? dutch.categories : englishCategories;
const projects = isDutch ? englishProjects.map((project) => {
  const translation = dutch.projectText[project.id];
  if (!translation) return project;
  const { alt, ...text } = translation;
  return {
    ...project,
    ...text,
    photos: project.photos.map((photo, index) => ({ ...photo, alt: alt[index] ?? photo.alt })),
  };
}) : englishProjects;
const patterns = isDutch ? englishPatterns.map((pattern) => {
  const translation = dutch.patternText[pattern.projectId];
  if (!translation) return pattern;
  const { measurementLabels, ...text } = translation;
  return {
    ...pattern,
    ...text,
    measurements: pattern.measurements?.map(([label, value], index) => [measurementLabels[index] ?? label, value]),
  };
}) : englishPatterns;
const ui = isDutch ? dutch.ui : {
  photo: "Project photo pending",
  overview: "Overview photo pending",
  detail: "Detail photo pending",
  inquiry: "Inquire about this project",
  instagram: "Inquire on Instagram",
  materials: "Materials",
  process: "Process notes",
  all: "All creations",
  shown: count => `${count} creations shown.`,
  download: "Download the PDF",
  pending: "PDF pending final testing and verification",
  patternPhoto: "Pattern preview photo pending",
  emailCopy: "Have a question about a creation or an idea for a collaboration? Reach out by email or Instagram.",
};

function siteUrl(path) {
  return new URL(path, new URL("../", import.meta.url)).href;
}

function element(tag, className, label) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (label) node.textContent = label;
  return node;
}

function photo(photoData, label = ui.photo) {
  const placeholder = element("span", "photo placeholder");
  placeholder.append(element("span", "photo-label", label));
  if (!photoData) return placeholder;

  const image = element("img", "photo");
  image.alt = photoData.alt;
  image.loading = "lazy";
  image.decoding = "async";
  image.addEventListener("error", () => image.replaceWith(placeholder), { once: true });
  image.src = siteUrl(photoData.src);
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
    ui.emailCopy;
}
if (site.logo) {
  const logo = element("img", "logo");
  logo.alt = "";
  logo.width = 65;
  logo.height = 65;
  logo.addEventListener("error", () => logo.remove(), { once: true });
  logo.src = siteUrl(site.logo);
  document.querySelector("[data-brand]").prepend(logo);
}
if (site.favicon) {
  const favicon = element("link");
  favicon.rel = "icon";
  favicon.href = siteUrl(site.favicon);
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
    : [photo(null, ui.overview), photo(null, ui.detail)]));
  const inquiry = element("a", "button", ui.inquiry);
  inquiry.href = site.email
    ? `mailto:${site.email}?subject=${encodeURIComponent(project.title)}`
    : site.instagram;
  if (!site.email) inquiry.textContent = ui.instagram;
  content.replaceChildren(element("p", "eyebrow", categories[project.category]), heading, photos,
    element("p", "", project.description));
  if (project.materials) {
    content.append(element("h3", "", ui.materials), element("p", "", project.materials));
  }
  if (project.notes) {
    content.append(element("h3", "", ui.process), element("p", "", project.notes));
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
  document.querySelector("#results").textContent = ui.shown(shown.length);
}

for (const [id, label] of [["all", ui.all], ...Object.entries(categories)]) {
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
    const link = element("a", "button", ui.download);
    link.href = siteUrl(pattern.pdf);
    link.download = "";
    text.append(link);
  } else {
    text.append(element("p", "pending", ui.pending));
  }
  row.append(photo(project?.photos[0], ui.patternPhoto), text);
  document.querySelector("#pattern-list").append(row);
}
