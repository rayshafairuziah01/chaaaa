import type { Register, ThemeSetArgs, ThemeMessageRule } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene'

// White page; soft pink, baby blue and pastel yellow as accents only.
const PINK = '#f8c8dc'
const BLUE = '#bfe0f7'
const YELLOW = '#fdf0a6'
const INK = '#3a3340'

const { theme, problems } = makeColors({
  label: 'Pastel White',
  only: 'light',
  roles: { accent: '#7ab8e8', pro: '#e88fb5', warning: '#e6c24a', success: '#7cc49a', danger: '#e07a8a' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#fdf0f5', // soft pink frame; the chat itself stays white through the backdrop
        'surface-1': '#ffffff',
        'surface-2': '#ffffff',
        'surface-3': '#ffffff',
        'text-primary': INK,
        'text-secondary': '#5a5262',
        'text-muted': '#6e6676',
      },
    },
  },
})

// A circle as path data. Each petal is its own path: even-odd fill would cut holes where they overlap.
const circle = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`

// Pink pill inset 10 from the top and right, so the flower on its top-right corner pokes out past it.
const FX = 52
const FY = 12
const PETALS = [0, 1, 2, 3, 4]
  .map(i => {
    const a = (i * 2 * Math.PI) / 5 - Math.PI / 2
    return circle(+(FX + 6.4 * Math.cos(a)).toFixed(2), +(FY + 6.4 * Math.sin(a)).toFixed(2), 5.2)
  })

const PILL = 'M14 10H40A14 14 0 0 1 54 24V50A14 14 0 0 1 40 64H14A14 14 0 0 1 0 50V24A14 14 0 0 1 14 10Z'

const bubble: ThemeMessageRule = { color: INK, radius: 16, paddingX: 14, paddingY: 10 }

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'pastel-collage', glass: false },
  overrideColorScheme: 'light',
}

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    UserMessage: {
      ...bubble,
      backgroundColor: PINK,
      paddingTop: 20,
      paddingRight: 30,
      fill: {
        vector: {
          viewBox: 64,
          slice: 24,
          paths: [
            { d: PILL, color: PINK },
            ...PETALS.map(d => ({ d, color: '#a8d4f2' as const })),
            { d: circle(FX, FY, 3.8), color: '#ffffff' },
          ],
        },
      },
    },
    AssistantMessage: { ...bubble, backgroundColor: '#ffffff', borderColor: BLUE, borderWidth: 2 },
    ToolUse: { color: INK, backgroundColor: YELLOW, radius: 10, paddingX: 8 },
    Heading: { color: '#4a8fc4' },
  },
}

export const register: Register = on => {
  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') return next(e)
    const { Svg } = $.ui.resolve(e)
    return <Svg source={SCENE} alt="A faint pastel collage of gingham, lace stars, buttons and a butterfly" />
  })

  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) $.ui.toast(unpainted)

    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      $.ui.log(String(error))
      set = await $.theme.set(BASE)
    }
    if (!set.isDrawn) $.ui.status(set.reason)

    return next(e)
  })
}
