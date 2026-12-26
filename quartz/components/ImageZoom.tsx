import { QuartzComponent, QuartzComponentConstructor } from "./types"

/**
 * Shows nothing by itself: a click on an image of a note (or Enter, with the keyboard) opens it
 * bigger, over the page. The X, Esc and a click outside the image close it. Images that are links
 * stay links. It fills the screen, up to three times the size on the page, so that small images
 * don't get too blurred.
 */
const ImageZoom: QuartzComponent = () => null

ImageZoom.afterDOMLoaded = `
const zoomable = (element) => element.matches?.("article img") && !element.closest("a, button, .popover")

const zoomImage = (image) => {
  const { width, height } = image.getBoundingClientRect()
  if (!width || !height) return

  const dialog = document.createElement("dialog")
  dialog.className = "image-zoom"
  dialog.setAttribute("aria-label", image.alt || "Image")

  const close = document.createElement("button")
  close.type = "button"
  close.textContent = "×"
  close.setAttribute("aria-label", "Close")

  const big = document.createElement("img")
  big.src = image.currentSrc || image.src
  big.alt = image.alt
  big.style.width = "min(92vw, " + (88 * width) / height + "vh, " + 3 * width + "px)"
  big.style.aspectRatio = width + " / " + height

  dialog.append(close, big)
  dialog.addEventListener("click", (event) => {
    if (event.target !== big) dialog.close()
  })
  dialog.addEventListener("close", () => dialog.remove())
  document.body.append(dialog)
  dialog.showModal()
}

const closeZoom = () => document.querySelector("dialog.image-zoom")?.close()

document.addEventListener("click", (event) => {
  if (zoomable(event.target)) zoomImage(event.target)
})
// Esc too: Quartz's scripts cancel it, so the dialog doesn't close by itself
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeZoom()
  if (event.key === "Enter" && zoomable(event.target)) {
    event.preventDefault() // or the same key press would also click on the X
    zoomImage(event.target)
  }
}, { capture: true })
document.addEventListener("prenav", closeZoom)
document.addEventListener("nav", () => {
  for (const image of document.querySelectorAll("article img")) {
    if (!zoomable(image)) continue
    image.classList.add("zoomable")
    image.tabIndex = 0
  }
})
`

export default (() => ImageZoom) satisfies QuartzComponentConstructor
