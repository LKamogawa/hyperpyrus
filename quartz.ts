import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import DesktopOnly from "./quartz/components/DesktopOnly"
import Links from "./quartz/components/Links"

const config = await loadQuartzConfig()
export default config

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
