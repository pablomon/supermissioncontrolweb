import { config } from '../config'
import { Eyebrow, Heading, Lead, Section } from './ui'

// Lo que la app hace y lo que no, en los términos en que se pregunta la gente.
// Hay poco que contar, y eso es exactamente el argumento: la lista corta es la
// prueba.
const POINTS = [
  {
    title: 'What the Accessibility permission is for',
    body: 'Three things: reading where Mission Control has put each thumbnail, pressing the close, minimize and zoom buttons of the window you point at, and handling the keyboard shortcuts and the optional three-finger middle click. It is the single permission the app asks for.',
  },
  {
    title: 'What it never does',
    body: 'It does not record what you type: it only checks keys while Mission Control is open, to recognise its shortcuts. It does not take screenshots, read the contents of any window, or look at your files. The permission would technically allow some of that; the app does not do it, and there is nothing in it that would.',
  },
  {
    title: 'What leaves your Mac',
    body: 'It asks this site whether a newer version exists. If you own a licence, it also contacts the store, Polar. Activating sends your licence key and the name of your Mac, so you can tell your machines apart in the list. After that, it checks about once a day that the licence is still valid, using the key and the activation ID the store gave that Mac. No analytics, no account, no profile: the app sends nothing else that identifies you or your Mac.',
  },
  {
    title: 'What stays on your Mac',
    body: 'When your trial started and, once you have a licence, its key and your purchase email. They live in your keychain and in a file in your own Library folder. Your settings are kept there too, along with a small log of what the app did, including the names of the apps whose windows you closed. The log is never sent anywhere. Deleting the app leaves all of this behind; the trial date is kept so that reinstalling does not hand out a second trial.',
  },
  {
    title: 'What this website counts',
    body: 'This is about the website, not the app. It counts visits with Cloudflare Web Analytics, which does not use cookies, and it keeps a daily total of how many times the trial is downloaded. That total is only a number: nothing about you or your Mac is stored with it.',
  },
]

export default function Privacy() {
  return (
    <Section id="privacy" className="py-14 sm:py-32">
      <div className="max-w-2xl">
        <Eyebrow>Privacy</Eyebrow>
        <Heading>It asks for a lot of trust. Here is what it does with it.</Heading>
        <Lead className="mt-5">
          Granting Accessibility to an app means letting it act on other apps’ windows,
          and that is a reasonable thing to hesitate over. {config.name} uses it only for
          what is listed here.
        </Lead>
      </div>

      <dl className="mt-12 grid gap-x-12 gap-y-9 sm:grid-cols-2">
        {POINTS.map((p) => (
          <div key={p.title}>
            <dt className="text-[0.9375rem] font-medium text-white">{p.title}</dt>
            <dd className="mt-2 text-[0.9375rem] leading-relaxed text-pretty text-ink-400">
              {p.body}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-10 text-sm text-ink-500">
        Questions about any of this?{' '}
        <a
          href={config.links.support}
          className="text-ink-300 underline decoration-white/20 underline-offset-4 transition hover:text-white"
        >
          Get in touch
        </a>
        .
      </p>
    </Section>
  )
}
