import { Eyebrow, Heading, Lead, Section } from './ui'

export default function MiddleClick() {
  return (
    <Section id="middle-click" className="py-14 sm:py-32">
      <div className="max-w-2xl">
        <Eyebrow>Trackpad</Eyebrow>
        <Heading>Middle click with three fingers.</Heading>
        <Lead className="mt-5">
          Tap or press the trackpad with three fingers for a middle click. It works
          everywhere in macOS, not only in Mission Control.
        </Lead>
        <p className="mt-5 text-[0.9375rem] leading-relaxed text-ink-400">
          It is off until you want it: click the app’s menu bar icon and choose Middle
          Click with Three Fingers.
        </p>
      </div>
    </Section>
  )
}
