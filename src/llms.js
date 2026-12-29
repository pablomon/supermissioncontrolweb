import { QUESTIONS } from './components/FAQ'
import { config, priceLabel } from './config'

const SITE = 'https://www.supermissioncontrol.com'
const { requirements, trial } = config

// /llms.txt: el resumen de la web para asistentes de IA (https://llmstxt.org).
// Sale de la misma configuración y las mismas preguntas que las páginas, para que
// un cambio de precio o de versión no lo deje mintiendo.
export function llmsText() {
  return `# ${config.name}

> A paid macOS menu bar utility. ${config.tagline}

- Price: ${priceLabel} ${config.price.currency}, one-time purchase. One license covers up to 5 Macs at a time. Refundable within 30 days.
- Trial: ${trial.days} days with every feature, no account or email address needed.
- Requirements: macOS ${requirements.minMacOS} (${requirements.minMacOSName}) to ${requirements.latestTested} (${requirements.latestTestedName}), ${requirements.architectures}.
- Sold directly, not through the Mac App Store. Signed and notarized by Apple.
- Developer: Pablo Monteserín. Not affiliated with Apple Inc.

## What it does

- Adds working close, minimize and zoom buttons to the window thumbnails in Mission Control and App Exposé.
- Applies ⌘W, ⌘M, ⌃⌘F and ⌘Q to the window under the cursor. Arrow keys move between windows and Return brings the selected one to the front.
- Holding ⌥ turns the red button into force quit, for apps that have stopped responding. Unsaved work is lost.
- Optional middle click by tapping or pressing the trackpad with three fingers, anywhere in macOS. It is off by default.

## Pages

- [Home](${SITE}/): features, setup, pricing and common questions
- [Release notes](${SITE}/release-notes/): what changed in each version
- [Privacy](${SITE}/privacy/): what the Accessibility permission is used for and what leaves the Mac
- [Download the free trial](${new URL(trial.downloadUrl, SITE)}): disk image, ${trial.sizeMB} MB

## Common questions

${QUESTIONS.map(({ q, a }) => `### ${q}\n\n${a}`).join('\n\n')}

## Contact

[${config.notify.address}](${config.links.support})
`
}
