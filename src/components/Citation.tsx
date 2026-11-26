import type { Source } from '../lib/sources.ts'

// "McCoy, A. W." or a title ending in "?" already closes itself
const end = (s: string) => (/[.?!]$/.test(s) ? s : `${s}.`)

// One place to change if the professor wants MLA instead of APA-ish.
// Titles are bold, never italic.
export default function Citation({ source }: { source: Source }) {
  const { author, date, title, publisher, note, url, verify } = source
  return (
    <>
      {author && <>{end(author)} </>}
      {date && <>({date}). </>}
      {title && <strong className="font-bold">{end(title)} </strong>}
      {publisher && <>{end(publisher)} </>}
      {note && <>({note}) </>}
      {url && (
        <a href={url} className="break-all underline underline-offset-2">
          {url}
        </a>
      )}
      {verify && <> [beripikahin: {verify}]</>}
    </>
  )
}
