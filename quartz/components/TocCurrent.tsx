import { QuartzComponent, QuartzComponentConstructor } from "./types"

/**
 * Shows nothing: it marks the section being read in the table of contents, with `aria-current`
 * (its colour is in custom.scss). Quartz's own `in-view` class marks every heading down to the
 * bottom of the screen, so it runs ahead of the reader.
 *
 * The current section is the last one whose heading is above a line at 10% of the screen. Near
 * the end of the page the line moves down to the bottom, to reach the last, short sections. On a
 * page too short to scroll nothing is marked.
 */
const TocCurrent: QuartzComponent = () => null

TocCurrent.afterDOMLoaded = `
const markCurrentSection = () => {
  const links = [...document.querySelectorAll("ul.toc-content a[data-for]")]
  if (links.length === 0) return

  const page = document.documentElement
  const height = window.innerHeight
  const scrollable = page.scrollHeight - height
  // How much of the last stretch is left: 1 before it, 0 at the end of the page
  const left = Math.min(1, (scrollable - window.scrollY) / Math.min(scrollable, height * 0.9))
  const line = height * (1 - 0.9 * left)
  const current = links.findLast((link) => {
    if (scrollable <= 0) return false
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
