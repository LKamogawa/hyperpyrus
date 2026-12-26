import { QuartzComponent, QuartzComponentConstructor } from "./types"

/**
 * Shows nothing by itself: above every gallery (the cards of an Obsidian Base, such as the one in
 * Vernissage) it adds a button for each `category` its cards have, to show only those cards. New
 * categories get their button on their own. With fewer than two there is nothing to filter.
 */
const GalleryFilter: QuartzComponent = () => null

GalleryFilter.afterDOMLoaded = `
const categoryOf = (card) =>
  card.querySelector('[data-property$="category"] .bases-card-value:not(:has(.bases-empty-value))')
    ?.textContent.trim().toLowerCase()

document.addEventListener("nav", () => {
  for (const gallery of document.querySelectorAll("article .bases-cards-wrapper")) {
    if (gallery.querySelector(".gallery-filter")) continue
    const cards = [...gallery.querySelectorAll(".bases-card")]
    const categories = [...new Set(cards.map(categoryOf).filter(Boolean))].sort()
    if (categories.length < 2) continue

    const filter = document.createElement("div")
    filter.className = "gallery-filter"
    filter.setAttribute("role", "group")
    filter.setAttribute("aria-label", "Filter by category")
    for (const category of ["all", ...categories]) {
      const button = document.createElement("button")
      button.type = "button"
      button.textContent = category
      button.setAttribute("aria-pressed", String(category === "all"))
      button.addEventListener("click", () => {
        for (const other of filter.children) {
          other.setAttribute("aria-pressed", String(other === button))
        }
        for (const card of cards) {
          card.hidden = category !== "all" && categoryOf(card) !== category
        }
      })
      filter.append(button)
    }
    gallery.prepend(filter)
  }
})
`

export default (() => GalleryFilter) satisfies QuartzComponentConstructor
