import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import ContentMeta from "./quartz/components/ContentMeta"
import DesktopOnly from "./quartz/components/DesktopOnly"
import Links from "./quartz/components/Links"
import { componentRegistry } from "./quartz/components/registry"
import { QuartzPluginData } from "./quartz/plugins/vfile"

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

// "Most recent posts" is for posts: leave out the quotes, the tag pages and the archive
componentRegistry.setOptionOverrides("@quartz-community/recent-notes", {
  filter: ({ slug }: QuartzPluginData) => !/^(quotes\/|tags\/|archive$)/.test(slug ?? ""),
})

// Links is a component of this site, not a plugin, so it can't be placed from quartz.config.yaml.
// Add it at the end of the left sidebar, also on the page types that have their own `left` slot
// (folder and tag). Slots that are cleared in the YAML (404) stay empty.
// Desktop only: on mobile the sidebar is a single row, too narrow for it.
const links = DesktopOnly(Links())
const base = await loadQuartzLayout()
export const layout = await loadQuartzLayout({
  defaults: { left: [...(base.defaults.left ?? []), links] },
  byPageType: Object.fromEntries(
    Object.entries(base.byPageType)
      .filter(([, pageLayout]) => pageLayout.left?.length)
      .map(([pageType, pageLayout]) => [pageType, { left: [...pageLayout.left!, links] }]),
  ),
})
