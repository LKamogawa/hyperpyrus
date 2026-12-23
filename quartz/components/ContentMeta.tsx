import { dateIsFromFrontmatter, realDate } from "../util/dates"
import { classNames } from "../util/lang"
import { Date as DateTime } from "./Date"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"

const WORDS_PER_MINUTE = 200

/**
 * The line below a note's title: "Feb 06, 2026 · Updated Dec 23, 2026, 2 min read".
 * Used in place of the content-meta plugin's component (see quartz.ts), which shows one date.
 *
 * "Updated" is only shown for a `modified` date in the note's frontmatter, not one from git or
 * the file system: those are wrong on hosts that fetch just the last commit. Both dates are
 * written by .githooks/pre-commit.
 */
export default (() => {
  const ContentMeta: QuartzComponent = ({ cfg, fileData, displayClass }: QuartzComponentProps) => {
    const text = fileData.text
    if (!text) return null

    const published = realDate(fileData, "published")
    const modified = realDate(fileData, "modified")
    const updated =
      published &&
      modified &&
      modified > published &&
      dateIsFromFrontmatter(fileData, modified, "modified")
    const words = text.split(/\s+/).filter(Boolean).length

    return (
      <p class={classNames(displayClass, "content-meta")}>
        {published && (
          <span>
            <DateTime date={published} locale={cfg.locale} />
            {updated && (
              <>
                {" · Updated "}
                <DateTime date={modified} locale={cfg.locale} />
              </>
            )}
            {", "}
          </span>
        )}
        <span>{Math.ceil(words / WORDS_PER_MINUTE)} min read</span>
      </p>
    )
  }

  ContentMeta.css = `
.content-meta {
  margin-top: 0;
  color: var(--darkgray);
}
`
  return ContentMeta
}) satisfies QuartzComponentConstructor
