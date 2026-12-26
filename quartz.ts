import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import ContentMeta from "./quartz/components/ContentMeta"
import DesktopOnly from "./quartz/components/DesktopOnly"
import GalleryFilter from "./quartz/components/GalleryFilter"
import ImageZoom from "./quartz/components/ImageZoom"
import Links from "./quartz/components/Links"
import ReaderModeOff from "./quartz/components/ReaderModeOff"
import TocCurrent from "./quartz/components/TocCurrent"
import { componentRegistry } from "./quartz/components/registry"
import { registerCondition } from "./quartz/plugins/loader/conditions"
import { QuartzPluginData } from "./quartz/plugins/vfile"

// For `condition` in quartz.config.yaml: the home page, the index of a section and the archive, which
// have nothing to read in reader mode. Registered first, because loading the config uses it.
registerCondition("list-page", ({ fileData }) => /(^|\/)index$|^archive$/.test(fileData.slug ?? ""))

const config = await loadQuartzConfig()
export default config

// Show the published and modified dates: use our component wherever the content-meta plugin's
// would go. Its place on the page is still set in quartz.config.yaml.
const metaPlugin = "@quartz-community/content-meta"
const metaNames = [...componentRegistry.getAll()].filter(([, { source }]) => source === metaPlugin)
for (const [name, { manifest }] of metaNames) {
  componentRegistry.register(name, ContentMeta, metaPlugin, manifest)
}
if (metaNames.length === 0) console.warn(`quartz.ts: ${metaPlugin} not found, no "Updated" dates`)

// "Most recent posts" is for posts: leave out what the plugin's options can't, which are the quotes,
// the archive, and the notes and drawings kept as attachments
componentRegistry.setOptionOverrides("@quartz-community/recent-notes", {
  filter: ({ slug }: QuartzPluginData) =>
    !/^(quotes\/|archive$)|(^|\/)attachments\//.test(slug ?? ""),
})

// Links is a component of this site, not a plugin, so it can't be placed from quartz.config.yaml.
// Add it at the end of the left sidebar, above the graph (found by its styles, because it has no
// name), also on the page types that have their own `left` slot (folder and tag). Slots that are
// cleared in the YAML (404) stay empty.
// Desktop only: on mobile the sidebar is a single row, too narrow for it.
const links = DesktopOnly(Links())
const base = await loadQuartzLayout()
const left = [...(base.defaults.left ?? [])]
const graph = left.findIndex(({ css }) => String(css).includes(".graph"))
left.splice(graph === -1 ? left.length : graph, 0, links)
export const layout = await loadQuartzLayout({
  // The last four only add scripts, which work on every page: once is enough
  defaults: { left: [...left, ReaderModeOff(), TocCurrent(), GalleryFilter(), ImageZoom()] },
  byPageType: Object.fromEntries(
    Object.entries(base.byPageType)
      .filter(([, pageLayout]) => pageLayout.left?.length)
      .map(([pageType, pageLayout]) => [pageType, { left: [...pageLayout.left!, links] }]),
  ),
})
