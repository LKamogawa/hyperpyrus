import { QuartzComponent, QuartzComponentConstructor } from "./types"

/**
 * Shows nothing: it turns reader mode off when the reader goes to another page, because the
 * reader-mode plugin keeps it on until the next reload. It presses the plugin's own button, so
 * the plugin also knows that it is off. `pageshow` is for pages that the browser brings back as
 * they were, with its Back button.
 */
const ReaderModeOff: QuartzComponent = () => null

ReaderModeOff.afterDOMLoaded = `
const readerModeOff = () => {
  if (document.documentElement.getAttribute("reader-mode") === "on") {
    document.querySelector("button.readermode")?.click()
  }
}
document.addEventListener("prenav", readerModeOff)
window.addEventListener("pageshow", (event) => {
  if (event.persisted) readerModeOff()
})
`

export default (() => ReaderModeOff) satisfies QuartzComponentConstructor
