import { Eyebrow, Heading, Kbd, Section } from './ui'

// Lo mismo que Sparkle enseña al ofrecer cada actualización, que vive en
// App/build/releases/<versión>.html. Son dos sitios y hay que tocar los dos: si
// alguna vez divergen, manda el fichero, porque es el que ve quien ya la tiene
// instalada.
const RELEASES = [
  {
    version: '1.5.2',
    title: 'Force quit works on apps that resist it',
    body: (
      <>
        Some frozen apps ignored force quit and stayed open. They now get up to three
        seconds to quit and are then closed for good, along with the helper processes they
        started. Closing Mission Control with ⌥ held down no longer leaves force quit
        switched on.
      </>
    ),
  },
  {
    version: '1.5.1',
    title: 'Three-finger click fixed',
    body: (
      <>
        Clicking the trackpad with three fingers could open the context menu or do nothing
        instead of a middle click. It now does the same as a three-finger tap.
      </>
    ),
  },
  {
    version: '1.5',
    title: 'Middle click with three fingers',
    body: (
      <>
        Tap or click the trackpad with three fingers for a middle click, anywhere in
        macOS. It is off until you turn it on from the menu bar icon. The icon itself can
        now be hidden: open the app again to bring it back.
      </>
    ),
  },
  {
    version: '1.4',
    title: 'Works on macOS 27',
    body: (
      <>
        macOS 27 moved Mission Control out of the Dock, and the badge stopped appearing
        over the thumbnails. It is back. The badge also steps aside while you drag a
        window to another desktop.
      </>
    ),
  },
  {
    version: '1.3',
    title: 'Force quit is easier to find',
    body: (
      <>
        Unresponsive windows now show a dimmed ⌥ instead of nothing. The badge no longer
        replays its entrance animation when ⌥ changes it. Licence management moved to a
        single button.
      </>
    ),
  },
  {
    version: '1.2',
    title: 'Instructions from the menu bar',
    body: (
      <>
        New How It Works entry lists the shortcuts and force quit. Trial notice closes
        when a licence is activated. Stale Accessibility permission is detected and
        recovered.
      </>
    ),
  },
  {
    version: '1.1.2',
    title: 'Accessibility and menu bar fixes',
    body: (
      <>
        The app always appears in the Accessibility list. Revoked permission is detected
        immediately. Menu bar icon indicates when the trial has run out.
      </>
    ),
  },
  {
    version: '1.1.1',
    title: 'Welcome panel mentions force quit',
  },
  {
    version: '1.1',
    title: 'Force quit from Mission Control',
    body: <>Hold ⌥ over a thumbnail to turn the red button into force quit.</>,
  },
  {
    version: '1.0',
    title: 'First release',
    body: (
      <>
        Window controls drawn over Mission Control’s thumbnails: close, minimize and zoom
        whichever window you point at, without leaving the overview. The shortcuts you
        already know apply to it, the arrow keys walk the grid, and it behaves the same in
        App Exposé and across several displays.
      </>
    ),
  },
]

export default function Changelog() {
  return (
    <Section id="changelog" className="py-14 sm:py-32">
      <div className="max-w-2xl">
        <Eyebrow>Release notes</Eyebrow>
        <Heading>What has changed.</Heading>
      </div>

      <ol className="mt-12 space-y-px overflow-hidden rounded-2xl bg-ink-900 ring-1 ring-white/8">
        {RELEASES.map((r) => (
          <li key={r.version} className="border-b border-white/8 px-6 py-6 last:border-0 sm:px-8">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="rounded-md bg-ink-800 px-2 py-0.5 font-mono text-xs text-ink-300 ring-1 ring-white/10">
                {r.version}
              </span>
              <p className="text-[0.9375rem] font-medium text-white">{r.title}</p>
            </div>
            {r.body && (
              <p className="mt-3 max-w-3xl text-[0.9375rem] leading-relaxed text-pretty text-ink-400">
                {r.body}
              </p>
            )}
          </li>
        ))}
      </ol>
    </Section>
  )
}
