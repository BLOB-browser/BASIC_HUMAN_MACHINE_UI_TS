/**
 * Tailwind color palette — typed convenience re-export.
 *
 * Themes import this to reference Tailwind values by name rather than
 * hardcoding hex strings. The values are a generated copy of tailwindcss/colors
 * (./tw-palette.ts, scripts/gen-tw-palette.mjs) — importing tailwindcss at runtime
 * pulled Node-only code into browsers.
 *
 * Usage in a theme file:
 *   import { tw } from './tw'
 *   accentPrimary: tw.blue[600]
 */

import { twPalette } from './tw-palette'

type Palette = Record<string, string | Record<string, string>>

const c = twPalette as unknown as Palette

function scale(name: string): Record<string, string> {
  return c[name] as Record<string, string>
}

export const tw = {
  // Neutrals
  black:   c['black']   as string,
  white:   c['white']   as string,
  slate:   scale('slate'),
  gray:    scale('gray'),
  zinc:    scale('zinc'),
  neutral: scale('neutral'),
  stone:   scale('stone'),
  // Colors
  red:     scale('red'),
  orange:  scale('orange'),
  amber:   scale('amber'),
  yellow:  scale('yellow'),
  lime:    scale('lime'),
  green:   scale('green'),
  emerald: scale('emerald'),
  teal:    scale('teal'),
  cyan:    scale('cyan'),
  sky:     scale('sky'),
  blue:    scale('blue'),
  indigo:  scale('indigo'),
  violet:  scale('violet'),
  purple:  scale('purple'),
  fuchsia: scale('fuchsia'),
  pink:    scale('pink'),
  rose:    scale('rose'),
}
