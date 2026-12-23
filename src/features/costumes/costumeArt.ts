import type { CostumeId } from './costumes'

/** Panda's costumes are drawn in layers, using the same points as his body. */
type Layer = (ctx: CanvasRenderingContext2D, sway: number) => void
type CostumeArt = {
  /** Behind Panda, such as a cape. */
  back?: Layer
  /** On his body, under his head. */
  body?: Layer
  /** On his face, under his eyes. */
  mask?: Layer
  /** On top of everything, such as a hat. */
  top?: Layer
}

function oval(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  color: string,
  turn = 0,
) {
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.ellipse(x, y, width, height, turn, 0, Math.PI * 2)
  ctx.fill()
}

function shape(
  ctx: CanvasRenderingContext2D,
  color: string,
  points: [number, number][],
) {
  ctx.fillStyle = color
  ctx.beginPath()
  points.forEach(([x, y]) => ctx.lineTo(x, y))
  ctx.closePath()
  ctx.fill()
}

function line(
  ctx: CanvasRenderingContext2D,
  color: string,
  width: number,
  draw: () => void,
) {
  ctx.strokeStyle = color
  ctx.lineWidth = width
  ctx.lineCap = 'round'
  ctx.beginPath()
  draw()
  ctx.stroke()
}

function box(
  ctx: CanvasRenderingContext2D,
  color: string,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.roundRect(x, y, width, height, radius)
  ctx.fill()
}

function scarf(ctx: CanvasRenderingContext2D, sway: number, color: string) {
  box(ctx, color, -15, -4, 32, 9, 4)
  shape(ctx, color, [
    [-13, 0],
    [-31, 3 + Math.sin(sway * 2) * 4],
    [-14, 8],
  ])
}

function cape(ctx: CanvasRenderingContext2D, sway: number, color: string) {
  const wave = Math.sin(sway * 1.6) * 5
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.moveTo(10, -6)
  ctx.quadraticCurveTo(-26, -8, -50, 22 + wave)
  ctx.quadraticCurveTo(-38, 26, -34, 38 + wave * 0.5)
  ctx.quadraticCurveTo(-20, 32, -6, 36)
  ctx.closePath()
  ctx.fill()
}

function fivePoints(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string,
) {
  shape(
    ctx,
    color,
    Array.from({ length: 10 }, (_, point): [number, number] => {
      const reach = point % 2 ? size * 0.45 : size
      const angle = (point / 10) * Math.PI * 2 - Math.PI / 2
      return [x + Math.cos(angle) * reach, y + Math.sin(angle) * reach]
    }),
  )
}

export const costumeArt: Record<CostumeId, CostumeArt> = {
  explorer: {
    back: (ctx) => {
      box(ctx, '#8a5a2b', -28, -4, 20, 30, 7)
      box(ctx, '#6d4420', -31, 10, 12, 13, 4)
    },
    body: (ctx, sway) => {
      line(ctx, '#6d4420', 4, () => {
        ctx.moveTo(-11, 0)
        ctx.quadraticCurveTo(0, 12, -12, 27)
      })
      scarf(ctx, sway, '#1aa39a')
    },
  },

  guide: {
    back: (ctx) => {
      box(ctx, '#b5541c', -31, -10, 22, 38, 7)
      box(ctx, '#3f8f5a', -33, -20, 26, 11, 5)
    },
    body: (ctx) => {
      oval(ctx, 0, 15, 21, 19, '#e23b3b')
      line(ctx, '#ffd43d', 3, () => {
        ctx.moveTo(-9, 0)
        ctx.lineTo(12, 31)
      })
      line(ctx, 'white', 2.4, () => {
        ctx.moveTo(4, 0)
        ctx.lineTo(4, 14)
      })
    },
    top: (ctx) => {
      ctx.fillStyle = '#f59f00'
      ctx.beginPath()
      ctx.ellipse(1, -34, 25, 21, 0, Math.PI, Math.PI * 2)
      ctx.fill()
      box(ctx, '#c97a00', -26, -37, 54, 6, 3)
      oval(ctx, 5, -46, 6, 6, '#4b5563')
      oval(ctx, 5, -46, 4, 4, '#fff6a8')
      // A flag for the top of the mountain
      line(ctx, '#7c5528', 3, () => {
        ctx.moveTo(30, 36)
        ctx.lineTo(30, -24)
      })
      shape(ctx, '#2f86d6', [
        [31, -24],
        [47, -16],
        [31, -8],
      ])
    },
  },

  inventor: {
    body: (ctx) => {
      box(ctx, '#7a5a3a', -14, 0, 32, 32, 8)
      box(ctx, '#5e4329', -8, 15, 20, 11, 3)
      line(ctx, '#7a5a3a', 4, () => {
        ctx.moveTo(-9, 2)
        ctx.lineTo(-13, -6)
        ctx.moveTo(13, 2)
        ctx.lineTo(15, -6)
      })
      line(ctx, '#c4ccd4', 3, () => {
        ctx.moveTo(-3, 17)
        ctx.lineTo(-3, 9)
        ctx.moveTo(6, 17)
        ctx.lineTo(6, 8)
      })
    },
    top: (ctx) => {
      line(ctx, '#5e4329', 6, () => {
        ctx.moveTo(-22, -36)
        ctx.quadraticCurveTo(2, -44, 26, -36)
      })
      for (const eye of [-8, 12]) {
        oval(ctx, eye, -40, 10, 9, '#c98806')
        oval(ctx, eye, -40, 6.8, 6, '#8fe3f5')
        oval(ctx, eye - 2, -42, 1.8, 1.8, 'white')
      }
      // An idea
      oval(ctx, 36, -2, 9, 9.5, '#ffe066')
      box(ctx, '#8a99a8', 32, 6, 8, 7, 2)
      line(ctx, '#ffc21a', 2.4, () => {
        ctx.moveTo(36, -16)
        ctx.lineTo(36, -20)
        ctx.moveTo(48, -9)
        ctx.lineTo(52, -12)
      })
    },
  },

  stargazer: {
    back: (ctx, sway) => cape(ctx, sway, '#283a8f'),
    body: (ctx) => {
      oval(ctx, 0, 15, 21, 20, '#34489f')
      fivePoints(ctx, -7, 10, 4, '#ffe066')
      fivePoints(ctx, 9, 18, 5, '#ffe066')
      fivePoints(ctx, -4, 26, 3, '#ffe066')
      box(ctx, '#ffd43d', -15, -5, 32, 6, 3)
    },
    top: (ctx) => {
      shape(ctx, '#34489f', [
        [-21, -36],
        [8, -72],
        [23, -36],
      ])
      box(ctx, '#ffd43d', -23, -40, 48, 6, 3)
      fivePoints(ctx, 3, -50, 6, '#ffe066')
      // Telescope
      ctx.save()
      ctx.translate(30, 6)
      ctx.rotate(-0.7)
      box(ctx, '#c98806', -8, -4, 16, 8, 2)
      box(ctx, '#8a5a2b', 6, -6, 16, 12, 2)
      box(ctx, '#ffd43d', 20, -7, 4, 14, 1)
      ctx.restore()
    },
  },

  detective: {
    body: (ctx, sway) => {
      oval(ctx, 0, 15, 21, 19, '#a9793f')
      line(ctx, '#7c5528', 1.6, () => {
        for (const x of [-10, 0, 10]) {
          ctx.moveTo(x, 0)
          ctx.lineTo(x, 31)
        }
        ctx.moveTo(-19, 12)
        ctx.lineTo(19, 12)
        ctx.moveTo(-17, 23)
        ctx.lineTo(17, 23)
      })
      scarf(ctx, sway, '#b23a2e')
    },
    top: (ctx) => {
      oval(ctx, 25, -33, 12, 4, '#7c5528', 0.15)
      oval(ctx, -22, -33, 10, 4, '#7c5528', -0.15)
      ctx.fillStyle = '#a9793f'
      ctx.beginPath()
      ctx.ellipse(1, -34, 23, 19, 0, Math.PI, Math.PI * 2)
      ctx.fill()
      line(ctx, '#7c5528', 1.8, () => {
        ctx.moveTo(1, -53)
        ctx.lineTo(1, -34)
        ctx.moveTo(-20, -42)
        ctx.lineTo(22, -42)
      })
      oval(ctx, 1, -53, 3.5, 2.5, '#7c5528')
      // Magnifying glass
      line(ctx, '#5a3a18', 5, () => {
        ctx.moveTo(26, 16)
        ctx.lineTo(31, 6)
      })
      oval(ctx, 35, -3, 11, 11, '#4b5563')
      oval(ctx, 35, -3, 8, 8, '#cdefff')
      oval(ctx, 32, -6, 2.4, 2.4, 'white')
    },
  },

  scientist: {
    body: (ctx) => {
      oval(ctx, 0, 16, 22, 20, 'white')
      shape(ctx, '#3e8ed0', [
        [-3, -3],
        [15, -3],
        [6, 15],
      ])
      line(ctx, '#b9c6d2', 1.8, () => {
        ctx.moveTo(6, 15)
        ctx.lineTo(6, 35)
        ctx.ellipse(0, 16, 22, 20, 0, 0, Math.PI * 2)
      })
      oval(ctx, 10, 22, 1.6, 1.6, '#7b8a99')
      oval(ctx, 10, 28, 1.6, 1.6, '#7b8a99')
      box(ctx, '#e54b4b', -11, 12, 3, 8, 1)
    },
    mask: (ctx) => {
      line(ctx, '#33415c', 5, () => {
        ctx.moveTo(-26, -22)
        ctx.lineTo(28, -22)
      })
      for (const eye of [-7, 14]) {
        oval(ctx, eye, -21, 11, 10.5, '#33415c')
        oval(ctx, eye, -21, 8.4, 8, '#c5f3ff')
      }
    },
    top: (ctx) => {
      // Test tube with something fizzy inside
      box(ctx, '#d8f0f7', 26, -10, 10, 25, 5)
      box(ctx, '#58c96b', 27.5, 0, 7, 13.5, 3.5)
      oval(ctx, 30, -15, 2.6, 2.6, '#8be39a')
      oval(ctx, 34, -21, 1.8, 1.8, '#8be39a')
    },
  },

  diver: {
    back: (ctx) => box(ctx, '#ffd43d', -29, -2, 14, 30, 6),
    body: (ctx) => {
      oval(ctx, 0, 14, 21, 20, '#1c5fa8')
      oval(ctx, 6, 17, 11, 13, '#2f86d6')
      line(ctx, '#ffd43d', 3, () => {
        ctx.moveTo(-12, -1)
        ctx.lineTo(-2, 31)
      })
      shape(ctx, '#ff9f2e', [
        [-15, 33],
        [5, 41],
        [-13, 41],
      ])
      shape(ctx, '#ff9f2e', [
        [5, 33],
        [27, 41],
        [5, 41],
      ])
    },
    mask: (ctx) => {
      box(ctx, '#ffb21c', -21, -33, 48, 23, 10)
      box(ctx, '#c9f2ff', -17, -30, 40, 17, 7)
    },
    top: (ctx) => {
      line(ctx, '#ff7a2f', 5, () => {
        ctx.moveTo(-23, -16)
        ctx.quadraticCurveTo(-31, -20, -30, -34)
        ctx.lineTo(-30, -58)
      })
      line(ctx, 'white', 5, () => {
        ctx.moveTo(-30, -52)
        ctx.lineTo(-30, -57)
      })
    },
  },

  vet: {
    body: (ctx) => {
      oval(ctx, 0, 15, 21, 20, '#35b38a')
      shape(ctx, '#fff1dc', [
        [-4, -4],
        [14, -4],
        [5, 8],
      ])
      line(ctx, '#2d3a55', 2.6, () => {
        ctx.moveTo(-9, -2)
        ctx.quadraticCurveTo(-8, 16, 4, 17)
        ctx.quadraticCurveTo(17, 15, 17, -2)
        ctx.moveTo(4, 17)
        ctx.lineTo(4, 23)
      })
      oval(ctx, 4, 25, 4.4, 4.4, '#2d3a55')
      oval(ctx, 4, 25, 2.2, 2.2, '#dfe7ef')
    },
    top: (ctx) => {
      ctx.fillStyle = '#35b38a'
      ctx.beginPath()
      ctx.ellipse(1, -36, 24, 16, 0, Math.PI, Math.PI * 2)
      ctx.fill()
      box(ctx, '#268968', -24, -38, 50, 6, 3)
      // Paw print
      oval(ctx, 1, -43, 3.6, 2.8, 'white')
      for (const [x, y] of [
        [-4, -46.5],
        [-1, -49],
        [3, -49],
        [6, -46.5],
      ] as const)
        oval(ctx, x, y, 1.5, 1.7, 'white')
    },
  },

  teacher: {
    body: (ctx) => {
      oval(ctx, 0, 15, 21, 19, '#7a4fb5')
      shape(ctx, 'white', [
        [-4, -4],
        [14, -4],
        [5, 11],
      ])
      shape(ctx, '#e5484d', [
        [5, 2],
        [-4, -3],
        [-4, 7],
      ])
      shape(ctx, '#e5484d', [
        [5, 2],
        [14, -3],
        [14, 7],
      ])
      oval(ctx, 5, 2, 2.4, 2.6, '#b52e33')
    },
    top: (ctx) => {
      line(ctx, '#2b2350', 2.6, () => {
        ctx.moveTo(2.2, -21)
        ctx.lineTo(4.8, -21)
        ctx.moveTo(2.2, -21)
        ctx.ellipse(-7, -21, 9.2, 9, 0, 0, Math.PI * 2)
        ctx.moveTo(23.2, -21)
        ctx.ellipse(14, -21, 9.2, 9, 0, 0, Math.PI * 2)
      })
      box(ctx, '#2b2350', -15, -46, 33, 9, 3)
      shape(ctx, '#3d3270', [
        [1, -60],
        [34, -49],
        [1, -39],
        [-32, -49],
      ])
      line(ctx, '#ffd43d', 2.2, () => {
        ctx.moveTo(1, -50)
        ctx.lineTo(-24, -47)
        ctx.lineTo(-24, -36)
      })
      oval(ctx, -24, -34, 2.6, 4, '#ffd43d')
      // Book
      box(ctx, '#2f86d6', 23, 3, 17, 21, 2)
      box(ctx, 'white', 26, 6, 11, 4, 1)
    },
  },

  super: {
    back: (ctx, sway) => cape(ctx, sway, '#e23b3b'),
    body: (ctx) => {
      oval(ctx, 0, 14, 21, 20, '#2456b8')
      box(ctx, '#ffd43d', -20, 22, 40, 6, 2)
      fivePoints(ctx, 6, 11, 9, '#ffd43d')
      box(ctx, '#e23b3b', -15, -5, 32, 7, 3)
    },
    mask: (ctx) => {
      box(ctx, '#e23b3b', -25, -29, 52, 16, 8)
      oval(ctx, -7, -21, 7, 6.4, 'white')
      oval(ctx, 14, -21, 7, 6.4, 'white')
    },
  },

  star: {
    back: (ctx, sway) => cape(ctx, sway, '#7b3fc4'),
    body: (ctx) => {
      oval(ctx, 0, 14, 21, 20, '#fff6dc')
      box(ctx, '#ffd43d', -15, -5, 32, 7, 3)
      line(ctx, '#e5484d', 3, () => {
        ctx.moveTo(-4, 0)
        ctx.lineTo(4, 14)
        ctx.lineTo(12, 0)
      })
      oval(ctx, 4, 19, 8, 8, '#f2a900')
      fivePoints(ctx, 4, 19, 6, '#fff6c9')
    },
    top: (ctx) => {
      shape(ctx, '#ffd43d', [
        [-19, -36],
        [-23, -58],
        [-10, -47],
        [1, -63],
        [12, -47],
        [25, -58],
        [21, -36],
      ])
      box(ctx, '#f2a900', -20, -40, 42, 6, 2)
      oval(ctx, 1, -47, 3.4, 3.8, '#e5484d')
      oval(ctx, -12, -44, 2.4, 2.6, '#2f86d6')
      oval(ctx, 14, -44, 2.4, 2.6, '#2f86d6')
    },
  },
}
