import { QuartzComponent, QuartzComponentConstructor } from "./types"

/**
 * Shows nothing: it marks the section being read in the table of contents, with `aria-current`
 * (its colour is in custom.scss). Quartz's own `in-view` class marks every heading down to the
 * bottom of the screen, so it runs ahead of the reader.
 *
 * The current section is the last one whose heading is above a line at 10% of the screen. Near
 * the end of the page the line moves down to the bottom, to reach the last, short sections.
 */
const TocCurrent: QuartzComponent = () => null

TocCurrent.afterDOMLoaded = `
const markCurrentSection = () => {
  const links = [...document.querySelectorAll("ul.toc-content a[data-for]")]
  if (links.length === 0) return

  const page = document.documentElement
  const left = page.scrollHeight - window.innerHeight - window.scrollY
  const line = Math.max(window.innerHeight * 0.1, window.innerHeight - left)
  const current = links.findLast((link) => {
    const heading = document.getElementById(link.dataset.for)
    return heading?.getClientRects().length && heading.getBoundingClientRect().top <= line
  })
  for (const link of links) {
    if (link === current) link.setAttribute("aria-current", "location")
    else link.removeAttribute("aria-current")
  }
}
document.addEventListener("nav", markCurrentSection)
document.addEventListener("scroll", markCurrentSection, { passive: true })
window.addEventListener("resize", markCurrentSection, { passive: true })
`

export default (() => TocCurrent) satisfies QuartzComponentConstructor
