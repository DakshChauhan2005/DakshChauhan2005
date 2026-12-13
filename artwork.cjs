/**
 * Pixel scenes for the profile README. Regenerate with node artwork.cjs.
 * A scene has a 600-unit canvas. Each starts with a clean palette of
 * gradient definitions, markup and CSS. All animation rules are opt-in
 * via prefers-reduced-motion, so the still frame works on its own.
 */
const fs = require('node:fs')
const { join } = require('node:path')
// Keep the city lights and clouds in the same place between runs.
let out = '',
  defs = '',
  css = '',
  motion = '',
  seed = 1
const W = 600,
  night = '#090f20',
  paper = '#fff3d7',
  mint = '#70f6d5',
  coral = '#ff9779',
  gold = '#ffc473',
  purple = '#cbb3ff'
// Park–Miller generator with inclusive integer bounds.

function rand(max, min = 0) {
  seed = (seed * 48271) % 2147483647
  return Math.floor((seed / 2147483647) * (max + 1 - min)) + min
}
const choose = (a) => a[rand(a.length - 1)]
const add = (s) => (out += s + '\n')
const hex = (s) => (s.startsWith('@') ? 'url(#' + s.slice(1) + ')' : s)

function rectangle(x, y, w, h, c, a = 1) {
  if (w > 0 && h > 0)
    add(`<path fill="${hex(c)}"${a !== 1 ? ' opacity="' + a + '"' : ''} d="M${x} ${y}h${w}v${h}h-${w}z"/>`)
}

function path(d, c, a = 1) {
  if (d) add(`<path fill="${hex(c)}"${a !== 1 ? ' opacity="' + a + '"' : ''} d="${d}"/>`)
}
const block = (x, y, w = 1, h = 1) => 'M' + x + ' ' + y + 'h' + w + 'v' + h + 'h-' + w + 'z'
const beginGroup = (cls = '', attr = '') => add('<g' + (cls ? ' class="' + cls + '"' : '') + attr + '>'),
  end = () => add('</g>')
const move = (x, y, scale = 1) => beginGroup('', ` transform="translate(${x} ${y}) scale(${scale})"`)

function group(fn) {
  let old = out
  out = ''
  fn()
  let frag = out
  out = old
  return frag
}
// Color stops use “color offset opacity”. The last two fields are optional.

function grad(id, colors, type = 'v') {
  const rad = type == 'r',
    tag = rad ? 'radialGradient' : 'linearGradient'
  defs +=
    '<' +
    tag +
    ' id="' +
    id +
    '"' +
    (rad ? '' : type == 'v' ? ' x1="0%" x2="0%" y1="0%" y2="100%"' : '') +
    '>'
  for (let i = 0; i < colors.length; i++) {
    let [color, offset, a = 1] = colors[i].split(' ')
    defs +=
      '<stop offset="' +
      (offset ?? (i / (colors.length - 1)).toFixed(2)) +
      '" stop-color="' +
      color +
      '" stop-opacity="' +
      a +
      '"/>'
  }
  defs += '</' + tag + '>\n'
}

function halo(x, y, rx, ry, color, a = 1) {
  let id = 'h' + color.slice(1)
  if (!defs.includes('id="' + id + '"')) grad(id, [color + ' 0 1', color + ' .48 .42', color + ' 1 0'], 'r')
  add(`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${id})" opacity="${a}"/>`)
}

function pixels(points, c) {
  path(points.map((pt) => block(...pt)).join(''), c)
}

function disc(x, y, radius, color) {
  let d = ''
  for (let i = -radius; i <= radius; i++) {
    let w = Math.round(Math.sqrt(radius ** 2 - i ** 2))
    if (w) d += block(x - w, y + i, 2 * w + 1)
  }
  path(d, color)
}
// Each SVG loads separately, so local IDs and class names can repeat.

function start() {
  out = ''
  css = ''
  defs = ''
  motion = ''
  seed = 777
}

function save(name, title, desc, h) {
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="${h * 2}" viewBox="0 0 600 ${h}" role="img" aria-labelledby="title desc">
<title id="title">${title}</title>
<desc id="desc">${desc}</desc>
<defs>
<clipPath id="edges"><rect width="600" height="${h}" rx="8"/></clipPath>
${defs}<style>
${css}
@media (prefers-reduced-motion:no-preference) {
${motion}
}
</style>
</defs>
<g clip-path="url(#edges)">
${out}</g>
</svg>\n`
  fs.writeFileSync(join(__dirname, name + '.svg'), svg.replace(/[ \t]+$/gm, ''))
}

function stars(w, h, count, bright) {
  let dim = '',
    light = ''
  for (let i = 0; i < count; i++) {
    let x = rand(w),
      y = rand(h)
    if (x > 22 && x < 303 && y > 42 && y < 128) continue
    if (i % 4) dim += block(x, y)
    else light += block(x, y)
  }
  path(dim, '#d2d4ff', 0.42)
  path(light, paper, 0.93)
  for (let [i, [x, y]] of bright.entries()) {
    beginGroup(i % 2 ? 'blink' : 'wink')
    halo(x, y, 6, 6, '#ffcd97', 0.29)
    path(block(x - 2, y, 5) + block(x, y - 2, 1, 5), paper)
    end()
  }
  if (motion.includes('@keyframes blink')) return
  motion += `
 @keyframes blink{0%,100%{opacity:1}50%{opacity:.24}}
 .blink{animation:blink 3.1s ease-in-out infinite}
 .wink{animation:blink 4s ease-in-out -2s infinite}
 `
}

function streak(x, y) {
  move(x, y)
  beginGroup('meteor')
  for (let i = 0; i < 18; i++) rectangle(i * 2, -i, 3, 1, paper, (1 - i / 18).toFixed(2))
  rectangle(-1, 0, 2, 2, paper)
  end()
  end()
  css += '.meteor{opacity:0}'
  motion += `
 @keyframes meteor{0%,75%{opacity:0;transform:translate(54px,-27px)}77%{opacity:1}85%,100%{opacity:0;transform:translate(-112px,56px)}}
 .meteor{animation:meteor 11s linear infinite}`
}
// Batch the city windows by color to keep the SVG small.

function skyline(base, limit, n, colors, windows, dim = 1) {
  let x = -1,
    s = {},
    ax = ''
  const rect = (x, y, w, h, c) => {
    s[c] = (s[c] || '') + block(x, y, w, h)
  }
  while (x < W) {
    let w = rand(n, 6),
      h = rand(limit, 5)
    let y = base - h,
      c = choose(colors)
    rect(x, y, w, h, c)
    if (rand(3) === 0) rect(x + 2, y - 3, w - 4, 3, c)
    if (rand(5) == 0) {
      let a = rand(13, 6)
      rect(x + 4, y - a, 1, a, c)
      ax += block(x + 4, y - a)
    }
    if (windows) {
      for (let i = 3; i < h - 2; i += 4)
        for (let j = 2; j < w - 2; j += 3)
          if (rand(100) < 28) rect(x + j, y + i, rand(2, 1), rand(2, 1), choose(windows))
    }
    x += w
  }
  beginGroup('', ` opacity="${dim}"`)
  for (let c of colors) path(s[c], c)
  path(ax, '#ff876f')
  if (windows) for (let c of windows) path(s[c], c)
  end()
}

function dome(x, b, k, c) {
  move(x, b, k)
  path(
    'M-18 0v-15h3v-3h2v-2h-2v-5h-1v-5h1v-3h2v-3h3v-2h3v-2h4v-2h2v-2h-1v-2h2v-5h1v5h2v2H1v2h3v2h4v2h3v2h3v3h2v3h1v5h-1v5h-2v2h2v3h3V0Z',
    c,
  )
  for (let i = -12; i < 14; i += 6) path(block(i, -12, 2, 6) + block(i, -13, 1), '#ffb17a', 0.75)
  rectangle(-14, -18, 29, 1, '#ffbc8a', 0.52)
  end()
}

function tower(x, b, h, c) {
  move(x, b)
  rectangle(-3, -h, 7, h, c)
  for (let j = 0; j < 3; j++) {
    let y = -h + 3 + j * 12
    rectangle(-5, y, 11, 2, c)
    rectangle(-4, y + 1, 9, 1, '#ffbe7c', 0.5)
    rectangle(-2, y + 4, 1, 4, '#ffba76', 0.7)
  }
  move(0, -h)
  path('M-5 0v-2h1v-3h2v-2h2v-4h1v4h2v2h2v3h1v2Z', c)
  end()
  end()
}

function cable(x, y, w, lift, sag, c, bulbs) {
  let x0 = x,
    y0 = y,
    d = '',
    lights = []
  for (let i = 1; i <= w; i++) {
    let t = i / w,
      yi = Math.round(y + t * lift + 4 * t * (1 - t) * sag)
    if (yi != y0 || i == w) {
      d += block(x0, Math.min(y0, yi), x + i - x0 + 1, Math.max(1, Math.abs(y0 - yi)))
      x0 = x + i
      y0 = yi
    }
    if (bulbs && i % 24 == 11) lights.push([x + i, yi])
  }
  path(d, c)
  lights.forEach(([a, b], i) => {
    rectangle(a, b, 1, 4, c)
    rectangle(a - 1, b + 3, 3, 2, c)
    beginGroup(i % 3 === 1 ? 'wink' : '')
    halo(a, b + 6, 10, 10, '#ffac66', 0.58)
    rectangle(a - 1, b + 5, 3, 3, '#ffb258')
    rectangle(a, b + 5, 1, 3, '#fff5bf')
    end()
  })
}

function train() {
  rectangle(0, 152, 600, 9, '#19162e')
  let tr = ''
  for (let x = 0; x < W; x += 30) {
    tr += block(x, 160, 6, 24) + block(x - 3, 160, 12, 4) + block(x - 1, 164, 8, 2)
  }
  path(tr, '#18182d')
  rectangle(0, 152, 600, 1, '#ffb46d', 0.8)
  rectangle(0, 155, 600, 2, '#352244')
  beginGroup('train')
  for (let j = 0; j < 4; j++) {
    move(55 * j, 141)
    rectangle(0, 1, 54, 9, '#201c3a')
    rectangle(1, 0, 52, 1, '#ff9571')
    rectangle(7, -1, 21, 1, '#3c2040')
    for (let i = 3; i < 53; i += 6) {
      rectangle(i, 3, 4, 3, choose(['#ffa75b', '#ffcd83', '#f4895a', '#ffe590']))
      rectangle(i, 3, 4, 1, '#ffebac', 0.6)
    }
    rectangle(0, 8, 54, 1, '#df665c')
    rectangle(2, 10, 49, 1, '#110f28')
    end()
  }
  rectangle(219, 144, 2, 7, '#191934')
  rectangle(220, 147, 2, 2, paper)
  halo(222, 148, 10, 6, gold, 0.87)
  end()
  css += '.train{transform:translateX(70px)}'
  motion +=
    '@keyframes trip{from{transform:translateX(-233px)}to{transform:translateX(610px)}} .train{animation:trip 22s linear -7s infinite}'
}

function drawScreen() {
  // monitor
  const ink = '#080e1e',
    rim = '#494166',
    edge = '#a36375',
    dark = '#15223a'
  halo(412, 139, 79, 59, '#34dfcc', 0.23)
  rectangle(401, 148, 14, 27, ink)
  rectangle(406, 148, 6, 26, rim)
  rectangle(389, 172, 37, 4, ink)
  rectangle(391, 172, 32, 1, '#736895')
  rectangle(348, 97, 119, 61, ink)
  rectangle(350, 95, 115, 65, ink)
  rectangle(351, 95, 113, 1, '#f59983')
  rectangle(466, 98, 1, 58, edge)
  rectangle(349, 97, 1, 59, '#40547c')
  grad('monitor', ['#11233c', '#0c182f', '#102b3a'])
  rectangle(352, 99, 111, 55, '@monitor')
  rectangle(352, 99, 111, 6, '#222f50')
  for (let i = 0; i < 3; i++) rectangle(355 + i * 4, 101, 2, 2, [coral, gold, mint][i])
  rectangle(390, 102, 35, 1, '#545774')
  rectangle(352, 105, 15, 49, '#101b32')
  rectangle(367, 105, 1, 49, '#304455')
  for (let i = 0; i < 8; i++) {
    rectangle(354, 109 + i * 5, 2, 2, choose([coral, mint, purple, gold]))
    rectangle(358, 109 + i * 5, choose([4, 5, 7]), 2, '#646996')
  }
  rectangle(353, 132, 13, 1, '#305066')
  const code = [
    [0, [7, 10, 5]],
    [5, [4, 6, 12, 4]],
    [10, [4, 9, 4]],
    [10, [7, 3, 12]],
    [5, [3]],
    [5, [6, 9, 12]],
    [0, [4]],
  ]
  for (let [i, [indent, bits]] of code.entries()) {
    let x = 378 + indent,
      y = 110 + 5 * i
    rectangle(371, y, 3, 2, '#364b66')
    if (i == 3) rectangle(375, y - 1, 84, 4, '#193952')
    for (let [j, w] of bits.entries()) {
      let c = [coral, purple, mint, '#64b7ff', gold, '#62cbcf'][(i + j * 2) % 6]
      rectangle(x, y, w, 2, c)
      x += w + 2
    }
  }
  rectangle(370, 145, 90, 1, '#33506b')
  rectangle(374, 149, 2, 2, mint)
  rectangle(378, 149, 14, 2, '#4cc2b2')
  beginGroup('blink')
  rectangle(394, 149, 3, 2, paper)
  end()
  path('M432 113h3v2h3v2h3v2h3v3h-3v2h-3v2h-3v2h-3v-4h3v-2h3v-3h-3v-2h-3z', mint)
  beginGroup('cursor')
  rectangle(445, 126, 10, 3, mint)
  end()
  halo(443, 122, 21, 19, mint, 0.14)
  rectangle(457, 156, 3, 1, mint)
  for (let i = 0; i < 3; i++) rectangle(452 - i * 3, 156, 1, 1, '#675376')
  motion +=
    '@keyframes cursor{0%,59%{opacity:1}60%,99%{opacity:.15}}.cursor{animation:cursor 1.7s steps(1) infinite}'
  // keyboard
  halo(398, 179, 64, 8, '#51d7ce', 0.25)
  path('M365 176h80v2h3v2h3v2h3v4h-98v-4h3v-2h3v-2h3Z', ink)
  rectangle(358, 185, 94, 1, '#895878')
  rectangle(366, 177, 78, 1, '#87d1cc')
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 14; j++)
      rectangle(366 + j * 6 - i * 2, 179 + i * 2, 4, 1, choose(['#928fba', '#68b5c0', '#6c7aa9', '#718db7']))
  rectangle(387, 183, 27, 1, '#8ae7d4')
  path('M466 178h10v1h3v1h2v5h-18v-5h2v-1h1Z', ink)
  rectangle(466, 178, 10, 1, '#da8694')
  rectangle(463, 184, 18, 1, '#375479')
}

function mug() {
  // enamel coffee cup
  move(322, 152)
  path('M0 2h20v4h6v2h2v9h-2v2h-7v4h-2v2H3v-2H1v-6H0Z', night)
  rectangle(20, 9, 5, 7, '#703b53')
  rectangle(1, 3, 18, 16, '#aa4b4f')
  rectangle(2, 6, 14, 15, '#da6958')
  rectangle(3, 6, 5, 15, '#f18463')
  rectangle(4, 6, 1, 14, '#ffaf78')
  rectangle(0, 2, 20, 2, '#ffd698')
  rectangle(2, 2, 16, 1, '#482639')
  rectangle(20, 6, 6, 1, '#ee8358')
  rectangle(26, 8, 1, 9, '#f97052')
  path('M7 10h3v1h1v-1h3v3h-1v1h-1v1h-1v1h-1v-1H9v-1H8v-1H7Z', paper)
  beginGroup('steam')
  path('M6-1v-4H4v-4h2v-3h2v-4h1v5H8v3H6v3h2v4ZM12-3v-4h2v-4h2v5h-2v3Z', '#ffe1bb', 0.78)
  end()
  end()
  motion +=
    '@keyframes steam{50%{transform:translate(1px,-4px);opacity:.36}}.steam{animation:steam 4.5s steps(6) infinite}'
}

function cat() {
  // an inky cat with a long tail
  move(525, 118)
  beginGroup('tail')
  path('M3 51h22v3h6v4h4v6h-2v4h-5v2h-8v2h-5v3h-4v5H7v-6h2v-4h6v-3h8v-2h4v-5H6Z', night)
  path('M24 52h4v1h3v2h2v2h-2v-1h-3v-2h-4ZM23 66h5v1h-5v1h-7v-1h7Z', '#925575')
  end()
  path(
    'M-21 0h2v2h3v2h2v2h3V5h11v1h3V4h2V2h3V0h2v12h2v10h-2v4H8v2h3v3h3v4h3v5h2v13h-2v4h-5v2h-34v-4h2v-3h2V35h2v-7h-3v-3h-3v-4h-1v-9h2Z',
    '#080d1d',
  )
  path(
    'M-21 0h2v2h3v2h2v2h3V5h10v1h3V4h2v2H3v2h-5V7h-9v1h-4V6h-2V4h-2v7h-2ZM-23 12h2v9h-2ZM-22 22h3v3h2v2h-2v-1h-2ZM-18 34h2v9h-2ZM-20 46h2v7h-2Z',
    '#ed8a72',
  )
  path('M10 12h2v11h-2v5H8v-8h2ZM10 29h2v3h3v4h2v5h2v11h-2v-9h-2v-6h-2v-4h-3Z', '#4a3660')
  rectangle(-18, 9, 2, 2, '#774058')
  rectangle(4, 8, 2, 2, '#75405b')
  beginGroup('eyes')
  pixels(
    [
      [-18, 16, 4, 3],
      [-7, 16, 4, 3],
    ],
    '#ffda7a',
  )
  rectangle(-17, 16, 1, 2, night)
  rectangle(-6, 16, 1, 2, night)
  end()
  rectangle(-12, 21, 2, 1, '#d7817c')
  pixels(
    [
      [-27, 21, 6],
      [-25, 23, 5],
      [0, 21, 8],
      [0, 23, 6],
    ],
    '#694061',
  )
  path('M-16 28h5v1h10v-1h5v2H0v1h-11v-1h-5Z', '#d65048')
  rectangle(-11, 31, 3, 3, '#ffc980')
  rectangle(-9, 34, 1, 1, '#ee784a')
  path('M-11 40h1v14h-1v2h-4v-1h3v-2h1ZM-1 47h1v7h5v1h-7v-5h1Z', '#232442')
  motion +=
    '@keyframes catblink{0%,46%,50%,100%{transform:scaleY(1)}48%{transform:scaleY(.1)}} .eyes{transform-origin:0 17px;animation:catblink 6s infinite}.tail{transform-origin:9px 54px;animation:sway 6s ease-in-out infinite}@keyframes sway{50%{transform:rotate(-12deg)}}'
  end()
}

function plant(x, y, s) {
  move(x, y, s)
  path('M-14 0h29v5h-2v8h-1v6h-1v4H-9v-4h-2v-6h-1V5h-2Z', '#0b1024')
  rectangle(-12, 0, 25, 2, '#a16775')
  rectangle(-12, 3, 24, 1, '#693852')
  rectangle(-10, 5, 3, 9, '#522d4a')
  rectangle(-9, 14, 3, 4, '#38213d')
  path('M0 0v-8h-3v-3h-4v-3h-4v-2h-4v-3h5v2h5v3h3v-11h2v15h2v-3h3v-3h4v-4h2v6H8v3H5v3H3v8Z', '#3b5c65')
  for (let i = 0; i < 8; i++) {
    let dir = i % 2 ? 1 : -1
    beginGroup(
      '',
      ` transform="translate(${(i % 4) * dir} ${-3 - i * 2.2}) scale(${dir * (0.68 + rand(6) / 10)} 1)"`,
    )
    path('M0 0v-6h2v-3h3v-2h4v-2h7v6h-2v3h-3v2H7v2Z', choose(['#0c2a37', '#0c3943', '#194858', '#1d4853']))
    path('M0-4v-3h2v-2h3v-2h4v-2h7v2h-6v2H6v2H3v3Z', choose(['#519081', '#61b890', '#3c9c8a']))
    end()
  }
  end()
}

function label(
  txt,
  x,
  y,
  size,
  color,
  weight = 600,
  tracking = 0,
  family = 'Segoe UI, Helvetica, Arial, sans-serif',
) {
  add(
    `<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" font-weight="${weight}" letter-spacing="${tracking}" fill="${color}">${txt}</text>`,
  )
}

function mono(txt, x, y, size, color, weight = 'bold', tracking = 0) {
  label(txt, x, y, size, color, weight, tracking, 'Consolas, Menlo, monospace')
}

function sky() {
  grad('sky', [
    '#0c1535 0',
    '#29377d .26',
    '#734c9d .45',
    '#e06c90 .61',
    '#ff9c71 .74',
    '#ffd187 .9',
    '#ffac86 1',
  ])
  rectangle(0, 0, 600, 160, '@sky')
  halo(463, 105, 184, 112, '#ff8350', 0.63)
  stars(600, 83, 100, [
    [38, 29],
    [440, 24],
    [396, 59],
    [285, 37],
    [557, 73],
    [319, 79],
    [150, 16],
    [342, 22],
    [116, 135],
    [289, 122],
  ])
  streak(374, 31)
  // sun over river
  halo(477, 67, 90, 90, '#ffb66c', 0.72)
  halo(477, 67, 42, 42, '#ffed94', 0.65)
  disc(477, 67, 26, '#ffedaf')
  disc(477, 66, 25, '#fff1c2')
  beginGroup('clouds')
  path(
    'M382 73h26v-2h9v-2h18v2h8v2h12v1h8v1h-81ZM475 84h23v-2h11v-3h9v-1h16v2h11v2h14v2h17v2H475ZM309 96h16v-3h12v-3h17v-2h14v2h20v2h17v1h13v2h-61v2h-48Z',
    '#ffac8e',
    0.86,
  )
  path(
    'M490 82h28v1h-28zM393 76h57v1h-57zM312 97h45v1h-45zM364 100h63v1h-63zM556 58h40v1h-40zM449 53h14v1h-14Z',
    '#ffe398',
  )
  path('M406 66h21v1h-21zM498 87h45v1h-45zM528 71h31v1h-31zM343 85h33v1h-33zM342 103h50v2h-50z', '#f89fa4')
  end()
  motion +=
    '@keyframes cloud{50%{transform:translateX(17px)}} .clouds{animation:cloud 23s steps(17) infinite}'
}

function hero() {
  start()
  sky()
  // skyline
  skyline(138, 31, 15, ['#b05470', '#bd5f75', '#d36e77'], null, 0.62)
  skyline(148, 32, 16, ['#713c6d', '#8e446b', '#953f66'], ['#fda65c', '#f29871'], 0.9)
  const c = '#4a2a57'
  dome(412, 144, 0.89, c)
  tower(384, 144, 35, c)
  tower(438, 144, 35, c)
  dome(481, 147, 1.05, c)
  tower(456, 148, 46, c)
  tower(506, 148, 46, c)
  dome(447, 149, 0.47, c)
  dome(517, 149, 0.45, c)
  tower(559, 145, 48, c)
  dome(585, 145, 0.82, c)
  skyline(157, 25, 17, ['#2c2045', '#342249', '#3f2551'], ['#ffab63', '#ffcf72', '#df6863', '#8f5479'])
  grad('water', ['#c34e61', '#854368', '#2c234b', '#111833'])
  rectangle(0, 157, 600, 48, '@water')
  for (let i = 0; i < 65; i++)
    rectangle(rand(600), rand(178, 158), rand(22, 1), 1, choose([gold, coral, '#fb8190']), 0.6)
  const railway = group(() => train())
  // desk light
  grad('board', ['#aa5561', '#623557', '#332444', '#14152b', '#091123'])
  rectangle(0, 169, 600, 36, '@board')
  rectangle(0, 169, 600, 1, '#f9956b')
  for (let i = 0; i < 74; i++)
    rectangle(rand(600), rand(201, 170), rand(38, 3), 1, choose(['#f19585', '#080d21', '#ffa065']), 0.18)
  halo(450, 174, 178, 25, '#ff9765', 0.24)
  halo(404, 175, 97, 16, '#339ea4', 0.39)
  // fade to indigo
  grad(
    'shade',
    [
      '#070f23 0 .99',
      '#091329 .26 .98',
      '#0a1130 .43 .89',
      '#0d1535 .52 .69',
      '#13163a .64 .12',
      '#251848 .8 0',
    ],
    'h',
  )
  rectangle(0, 0, 600, 205, '@shade')
  grad('bridgeFade', ['#081022 0 .9', '#081022 .22 .48', '#091229 .51 .25', '#070e27 .62 0'], 'h')
  defs += '<clipPath id="rail"><path d="M0 140h600v29H0Z"/></clipPath>'
  beginGroup('', ' clip-path="url(#rail)"')
  add(railway)
  rectangle(0, 140, W, 29, '@bridgeFade')
  end()
  for (let x of [370, 473, 520, 580]) halo(x, 178, 45, 7, '#090919', 0.9)
  beginGroup('', ' opacity=".45"')
  stars(300, 145, 44, [
    [40, 21],
    [257, 32],
    [102, 136],
  ])
  end()
  // right edge, draping lights
  cable(362, -4, 248, 5, 23, night, true)
  cable(473, -12, 140, 20, 32, night, false)
  rectangle(580, 0, 6, 168, night)
  rectangle(579, 0, 1, 168, '#cd645f')
  rectangle(592, 0, 8, 168, night)
  rectangle(583, 0, 1, 153, '#2a2445')
  for (let i = 0; i < 8; i++) {
    let x = rand(597, 535),
      y = (rand(36, 9) + (x - 535) * 0.6) | 0
    rectangle(x, 0, 1, y, '#102232')
    for (let j = 0; j < y; j += 6) {
      let dir = choose([-1, 1])
      path(
        block(x + (dir > 0 ? 1 : -4), j, 4, 3) + block(x + (dir > 0 ? 3 : -6), j + 2, 3, 4),
        choose(['#0a192c', '#103245', '#194049']),
      )
      rectangle(x + (dir > 0 ? 3 : -6), j + 6, 2, 1, '#37726a')
    }
  }
  drawScreen()
  mug()
  cat()
  plant(579, 154, 1)
  // books
  rectangle(252, 166, 58, 7, '#120f29')
  rectangle(254, 167, 52, 4, '#98747a')
  rectangle(253, 167, 7, 4, '#3b3863')
  rectangle(260, 158, 55, 8, '#0a1123')
  rectangle(262, 159, 51, 5, '#265667')
  rectangle(265, 160, 45, 3, '#d28675')
  rectangle(255, 152, 52, 6, '#29213d')
  rectangle(257, 153, 46, 3, '#b56969')
  rectangle(259, 154, 9, 1, '#ffbc6d')
  plant(284, 136, 0.72)
  label('Daksh Chauhan', 28, 92, 39, paper, 720, -1.55)
  add(
    '<text x="32" y="119" font-family="Consolas, Menlo, monospace" font-size="17" letter-spacing=".3" fill="' +
      mint +
      '">Software Engineer<tspan class="cursor" fill="' +
      coral +
      '">_</tspan></text>',
  )
  move(32, 40)
  path('M2 0h6v1h1v1h1v5H9v2H8v1H7v1H6v2H4v-2H3v-1H2V9H1V7H0V2h1V1h1Z', coral)
  rectangle(3, 3, 4, 4, night)
  end()
  mono('LUCKNOW, INDIA', 49, 50, 10, '#ffbd9b', 600, 1.35)
  css +=
    '@media (max-width:460px){text:first-of-type{font-size:42px}text:nth-of-type(2){font-size:21px}text:nth-of-type(3){font-size:14px}}'
  save(
    'desk',
    'Daksh Chauhan — Software Engineer',
    'A glowing code editor, coffee and a cat on a desk. A train passes the domes of Lucknow at dusk.',
    204,
  )
}
hero()

function pxBox(x, y, w, h, col, b = 3) {
  path(block(x + b, y, w - 2 * b, h) + block(x, y + b, w, h - 2 * b) + block(x + 1, y + 1, w - 2, h - 2), col)
}

function icon(rows, palette, x, y, s) {
  for (let [i, c] of Object.entries(palette)) {
    let d = ''
    for (let [row, line] of rows.entries())
      for (let [col, ch] of [...line].entries()) if (ch === i) d += block(x + col * s, y + row * s, s, s)
    path(d, c)
  }
}
// Link cards share a grid. Pass a drawing function for the right-hand scene.

function cover(idx, title, topic, stack, accent, base, mid, draw, slug, descr) {
  start()
  seed = idx * 2142
  grad('dusk', ['#091327 0', '#0d192e .41', base + ' 1'], 'h')
  rectangle(0, 0, W, 110, '@dusk')
  halo(493, 76, 178, 110, mid, 0.52)
  beginGroup('', ' transform="translate(306 0)"')
  stars(297, 104, 42, [
    [14, 37],
    [249, 28],
    [225, 95],
    [51, 14],
    [86, 90],
    [277, 64],
  ])
  end()
  draw()
  beginGroup('category')
  mono('0' + idx, 28, 29, 11, accent, 'bold', 0.6)
  rectangle(49, 25, 16, 1, accent)
  mono(topic, 73, 29, 11, accent, 600, 1.15)
  end()
  beginGroup('project')
  label(title, 26, 64, 29, paper, 700, -1.05)
  end()
  beginGroup('stack')
  mono(stack, 28, 87, 12, '#c5d2e4', 400, 0)
  end()
  css +=
    '@media (max-width:460px){.category{display:none}.project{transform:translateY(-11px)}.project text{font-size:34px}.stack text{font-size:15px;letter-spacing:-.35px}}'
  save(slug, title + ' — ' + topic, descr, 110)
}

function snap() {
  // message stream
  beginGroup('bubble')
  move(346, 19)
  pxBox(-2, 2, 128, 40, night, 5)
  pxBox(-2, -2, 128, 40, '#367880', 5)
  pxBox(0, 0, 124, 36, '#0d283b', 4)
  path('M15 34h15v2h-3v2h-3v2h-3v2h-3v2h-3Z', '#0d283b')
  icon(
    ['##.....##', '###...###', '#########', '#########', '#..###..#', '#########', '##.#.#.##', '..#####..'],
    { '#': mint },
    10,
    10,
    2,
  )
  rectangle(36, 11, 47, 4, '#7dd4d0')
  rectangle(86, 11, 12, 4, mint)
  rectangle(101, 11, 11, 4, '#5ea8b4')
  rectangle(36, 20, 24, 4, '#507e9c')
  rectangle(63, 20, 32, 4, '#437890')
  end()
  end()
  // reply
  move(412, 56)
  pxBox(-2, 2, 128, 39, night, 5)
  pxBox(-2, -2, 128, 39, '#b3ffe6', 5)
  pxBox(0, 0, 124, 35, '#70f5cd', 4)
  path('M107 34h-15v2h3v2h3v2h3v2h3v2h3Z', mint)
  icon(
    [
      '....#....',
      '....#....',
      '...###...',
      '..#####..',
      '#########',
      '..#####..',
      '...###...',
      '....#....',
      '....#....',
    ],
    { '#': '#0a3541' },
    95,
    8,
    2,
  )
  for (let [i, w] of [22, 12, 19, 11].entries()) {
    let x = [12, 37, 52, 74][i]
    rectangle(x, 10, w, 5, '#074654')
  }
  rectangle(12, 20, 12, 5, '#095867')
  for (let i = 0; i < 3; i++) {
    beginGroup('token' + i)
    rectangle([27, 50, 62][i], 20, [20, 9, 18][i], 5, '#206571')
    end()
  }
  end()
  for (let i = 0; i < 3; i++) {
    beginGroup('dot' + i)
    rectangle(378 + i * 8, 76, 4, 4, mint)
    end()
  }
  // send icon
  beginGroup('flight')
  move(496, 15)
  path('M0 12 28 0 20 26 12 18 7 23 8 15Z', paper)
  path('M8 15 24 4 12 18 7 23Z', '#92d6d2')
  end()
  end()
  motion += `
 @keyframes float{50%{transform:translateY(-3px)}}
 @keyframes flight{50%{transform:translate(3px,-3px)}}
 .bubble{animation:float 6s ease-in-out infinite}
 .flight{animation:flight 5s ease-in-out infinite}
 @keyframes chunk{0%,20%{opacity:0}21%,90%{opacity:1}100%{opacity:0}}
 @keyframes typing{0%,25%,100%{transform:translateY(0);opacity:.5}12%{transform:translateY(-3px);opacity:1}}`
  for (let i = 0; i < 3; i++)
    motion +=
      '.dot' +
      i +
      '{animation:typing 2.2s ease ' +
      i * 0.18 +
      's infinite}.token' +
      i +
      '{animation:chunk 4s linear ' +
      i * 0.32 +
      's infinite}'
}

function fileSearch() {
  // stacked documents
  move(363, 15)
  pxBox(21, 7, 136, 76, '#16142c')
  pxBox(23, 7, 134, 74, '#ac7796')
  pxBox(23, 9, 132, 70, '#412542')
  pxBox(11, 3, 135, 76, '#e29485')
  pxBox(10, 5, 134, 72, '#663557')
  pxBox(-2, -2, 134, 76, night)
  pxBox(0, 0, 130, 72, '#ffbd93')
  pxBox(1, 1, 128, 70, '#14172d')
  rectangle(1, 8, 128, 6, '#35213b')
  rectangle(3, 2, 124, 6, '#35213b')
  rectangle(6, 6, 4, 3, coral)
  rectangle(13, 6, 4, 3, gold)
  rectangle(20, 6, 4, 3, mint)
  rectangle(17, 14, 1, 57, '#38324c')
  for (let i = 0; i < 5; i++) {
    let y = 21 + i * 10
    rectangle(6, y, 6, 3, '#625477')
    rectangle(25 + (i % 2) * 7, y, rand(22, 12), 3, choose([purple, coral, '#e9759c']))
    rectangle(56, y, rand(31, 16), 3, i % 2 ? mint : '#65a4c1')
    rectangle(91, y, rand(25, 12), 3, coral)
  }
  rectangle(2, 37, 127, 10, '#725036', 0.8)
  rectangle(2, 37, 2, 10, gold)
  rectangle(6, 41, 6, 3, gold)
  rectangle(25, 41, 25, 3, gold)
  rectangle(55, 41, 28, 3, paper)
  end()
  // magnifying glass
  beginGroup('find')
  move(483, 58)
  halo(0, 0, 45, 45, gold, 0.25)
  for (let i = 0; i < 6; i++) rectangle(14 + 4 * i, 14 + 4 * i, 11, 11, night)
  for (let i = 0; i < 6; i++) rectangle(16 + 4 * i, 16 + 4 * i, 7, 7, i === 0 ? '#eb7e66' : '#ffa661')
  disc(0, 0, 24, night)
  disc(0, 0, 22, '#ff9757')
  disc(-1, -1, 21, '#ffdb8b')
  disc(0, 0, 18, night)
  disc(0, 0, 16, '#492b46')
  rectangle(-15, -4, 31, 9, '#88433e')
  rectangle(-15, -2, 13, 5, gold)
  rectangle(2, -2, 13, 5, paper)
  path('M-13-7v-4h3v-2h5v2h-4v2h-2v3h-2Z', paper)
  end()
  end()
  // source brackets
  move(527, 24)
  path('M-2 0h5v2H0v10h3v2h-5ZM15 0h5v14h-5v-2h3V2h-3Z', gold)
  mono('1', 6, 11, 12, paper)
  end()
  motion +=
    '@keyframes find{0%,20%,100%{transform:translateX(0)}55%,75%{transform:translateX(-32px)}}.find{animation:find 7s ease-in-out infinite}'
}

function desktop() {
  move(372, 10)
  pxBox(-3, -3, 159, 94, '#0d132b', 4)
  pxBox(-1, -1, 155, 90, '#d5baff', 4)
  grad('wall', ['#1d2360', '#7056b7', '#f386a8', '#ffb979'])
  pxBox(0, 0, 153, 88, '@wall', 4)
  rectangle(2, 3, 149, 5, '#282045')
  rectangle(6, 4, 4, 2, paper)
  rectangle(13, 4, 12, 2, purple)
  rectangle(28, 4, 8, 2, paper)
  rectangle(129, 4, 4, 2, paper)
  rectangle(136, 4, 11, 2, purple)
  halo(109, 36, 33, 33, '#ff995b', 0.63)
  disc(109, 36, 14, '#ffdc91')
  path('M1 55l18-8 12 3 10-5 17 7 17-12 13 5 7-3 11 5 9-1 8-6 11 3 18-12v45H1Z', '#704280')
  path('M1 62l16-6 17 5 30-13 26 16 8-6 19-4 22-7 13 1v33H1Z', '#382760')
  path('M1 80l50-27 24 15 39-5 16-6 22-4v31H1Z', '#191939')
  pxBox(37, 72, 80, 13, '#433964')
  for (let i = 0; i < 8; i++) {
    pxBox(
      40 + i * 10,
      75,
      7,
      7,
      [mint, coral, '#79bafb', purple, gold, '#ff7298', '#7ecfee', '#dcdae8'][i],
      1,
    )
  }
  end()
  beginGroup('projects')
  move(472, 42)
  pxBox(0, 2, 78, 42, '#12132a')
  pxBox(0, 0, 78, 41, '#fcddbe')
  rectangle(2, 3, 74, 4, '#e2aa9c')
  for (let i = 0; i < 3; i++) {
    rectangle(6 + i * 23, 13, 19, 13, ['#417794', '#d8726c', '#8966af'][i])
    rectangle(6 + i * 23, 29, 14, 2, '#644367')
    rectangle(6 + i * 23, 34, 9, 1, '#8a6782')
  }
  end()
  end()
  move(335, 24)
  pxBox(0, 3, 122, 47, '#0f1028')
  pxBox(0, -1, 122, 47, purple)
  pxBox(1, 0, 120, 45, '#14172c')
  rectangle(1, 5, 120, 6, '#342b53')
  rectangle(3, 1, 116, 5, '#342b53')
  for (let i = 0; i < 3; i++) rectangle(6 + i * 6, 4, 3, 3, [coral, gold, mint][i])
  mono('&gt;', 7, 32, 12, mint)
  mono('open projects', 18, 32, 12, paper, 'normal')
  beginGroup('blink')
  rectangle(109, 23, 5, 11, mint)
  end()
  end()
  beginGroup('pointer')
  move(458, 69)
  path('M0 0v20l5-4 4 7 6-3-4-7h7Z', night)
  path('M2 4v12l4-3 4 7 2-1-4-8h5Z', paper)
  end()
  end()
  motion +=
    '@keyframes click{0%,100%{transform:translate(7px,4px)}45%,55%{transform:translate(-8px,-5px)}}.pointer{animation:click 7s ease-in-out infinite}.projects{animation:pop 7s ease-in-out infinite;transform-origin:481px 89px}@keyframes pop{0%,40%,75%,100%{transform:scale(1)}54%,62%{transform:scale(.83,.68)}}'
}
cover(
  1,
  'SnapSeek',
  'REAL-TIME CHAT',
  'Node.js · Socket.IO · MongoDB',
  mint,
  '#0a3947',
  '#0d7876',
  snap,
  'snapseek',
  'A chat reply arrives in small pieces as the model generates it.',
)
cover(
  2,
  'Codebase Q&amp;A',
  'CODE SEARCH',
  'Express · Mistral · Vector search',
  gold,
  '#402039',
  '#a74c53',
  fileSearch,
  'code-search',
  'A magnifying glass highlights a source line in a stack of code files.',
)
cover(
  3,
  'Desktop portfolio',
  'WINDOW MANAGEMENT',
  'React · Canvas · Web Audio',
  purple,
  '#2f2356',
  '#704591',
  desktop,
  'desktop',
  'A terminal running open projects beside a project window on the desktop.',
)

// The four navigation links are independent SVGs, each wrapped in a Markdown link.

function linkButton(name, caption, color, rows, offset) {
  start()
  // Dashboard keys use a smaller coordinate space than the panoramas.
  beginGroup('', ' transform="scale(4)"')
  pxBox(0, 0, 150, 35, '#0a1529')
  rectangle(0, 34, 150, 1, color, 0.36)
  beginGroup('symbol')
  icon(rows, { '#': color }, offset, 9, 2)
  end()
  add(
    '<text fill="' +
      paper +
      '" x="87" y="23" text-anchor="middle" font-size="15.5" font-weight="600" font-family="Segoe UI, Helvetica, Arial, sans-serif">' +
      caption +
      '</text>',
  )
  css += '@media (max-width:115px){.symbol{display:none} text{font-size:22px;transform:translate(-12px,2px)}}'
  end()
  save(name, caption, caption + ' link', 144)
}
linkButton(
  'portfolio-link',
  'Portfolio',
  mint,
  [
    '##########',
    '#........#',
    '#.#......#',
    '#..#.....#',
    '#.#.###..#',
    '#........#',
    '##########',
    '....##....',
    '..######..',
  ],
  28,
)
linkButton(
  'resume-link',
  'Résumé',
  gold,
  [
    '######...',
    '#....##..',
    '#....###.',
    '#......#.',
    '#.####.#.',
    '#......#.',
    '#.###..#.',
    '#......#.',
    '########.',
  ],
  32,
)
linkButton(
  'linkedin-link',
  'LinkedIn',
  '#8dc5ff',
  ['##.......', '.........', '##.#####.', '##.##..##', '##.##..##', '##.##..##', '##.##..##', '##.##..##'],
  29,
)
linkButton(
  'email-link',
  'Email',
  coral,
  [
    '..........',
    '##########',
    '##......##',
    '#.#....#.#',
    '#..#..#..#',
    '#...##...#',
    '#........#',
    '##########',
  ],
  37,
)

function riverside() {
  start()
  grad('evening', ['#101c48 0', '#483a82 .24', '#ba557e .47', '#ff936b .66', '#ffcf82 1'])
  rectangle(0, 0, W, 61, '@evening')
  halo(351, 39, 170, 61, '#ff984d', 0.83)
  stars(600, 20, 50, [
    [43, 14],
    [119, 6],
    [237, 13],
    [394, 6],
    [523, 10],
  ])
  streak(310, 7)
  halo(350, 34, 36, 32, '#ffd066', 0.77)
  disc(350, 35, 14, '#fff2b5')
  path(
    'M195 22h38v-1h13v-1h20v2h13v1h-84ZM296 29h34v-1h11v2h-45ZM356 38h28v-2h10v-1h18v2h25v1h-81ZM30 24h75v1H30Z',
    '#ffbd94',
    0.75,
  )
  skyline(56, 21, 13, ['#b14d6e', '#d3606d', '#b65065'], null, 0.65)
  skyline(59, 19, 16, ['#713463', '#5f3364', '#86406a'], ['#ffb66c', '#ff8254'])
  const f = '#221936'
  // Terraces, domes and minarets on the far bank
  for (let [x, b, k] of [
    [35, 60, 0.7],
    [104, 59, 0.5],
    [262, 61, 0.58],
    [461, 61, 0.81],
    [494, 59, 0.47],
    [555, 60, 0.66],
  ])
    dome(x, b, k, f)
  for (let [x, h] of [
    [18, 32],
    [52, 32],
    [118, 25],
    [246, 25],
    [278, 25],
    [441, 37],
    [481, 37],
    [536, 31],
    [574, 31],
  ])
    tower(x, 60, h, f)
  // Rumi Darwaza silhouette
  move(179, 58)
  path('M-31 1v-16h4v-9h5v-3h4v-4h4v-3h4v-2h5v-1h3v-4h5v4h3v1h5v2h4v3h4v4h4v3h5v9h4V1Z', f)
  path('M-13 1v-14h2v-4h3v-4h4v-2h3v-2h3v2h3v2h4v4h3v4h2V1Z', '#f88158')
  path('M-10 1v-13h2v-4h3v-2h3v-2h5v2h3v2h3v4h2V1Z', '#cf5561')
  tower(-24, 0, 22, f)
  tower(24, 0, 22, f)
  for (let i = -16; i <= 16; i += 4) rectangle(i, -35 + Math.floor(Math.abs(i) * 0.55), 1, 3, '#ffbc75')
  for (let i of [-18, 18]) rectangle(i, -15, 2, 8, '#d17b6e')
  end()
  skyline(60, 9, 13, ['#191833', '#231b37'], ['#ffcf78', '#ff914d'])
  // Water and sunset reflections
  grad('ripples', ['#66305c', '#332348', '#0d132c'])
  rectangle(0, 60, W, 28, '@ripples')
  halo(350, 62, 53, 24, '#ff8753', 0.88)
  for (let k = 0; k < 3; k++) {
    beginGroup(['blink', 'wink', ''][k])
    let d = '',
      lights = ''
    for (let i = 0; i < 46; i++) {
      let x = rand(600),
        y = rand(78, 60)
      d += block(x, y, rand(12, 2))
      if (i < 12) lights += block(346 + rand(11, -11), y, rand(14, 3))
    }
    path(d, choose(['#ff9866', '#ffab85', '#ce76a8']), 0.42)
    path(lights, paper, 0.8)
    end()
  }
  // Sailing silhouette and distant birds
  move(309, 65)
  path('M-11 0h22v1H9v2H7v1H-7V3H-9V2h-2ZM0-14h1V0H0ZM-2-11v10h-8v-2h2v-2h2v-2h2v-4Z', night)
  end()
  for (let [x, y] of [
    [404, 22],
    [419, 28],
    [393, 31],
    [110, 18],
  ]) {
    move(x, y)
    pixels(
      [
        [0, 0, 3],
        [3, 1, 2],
        [5, 2],
        [6, 1, 2],
        [8, 0, 2],
      ],
      night,
    )
    end()
  }
  // Foreground parapet
  rectangle(0, 80, 600, 5, '#060c1c')
  for (let x of [4, 45, 111, 483, 534, 598]) {
    let h = rand(24, 17)
    rectangle(x, 83 - h, 2, h, night)
    rectangle(x - 2, 86 - h, 6, 2, night)
    rectangle(x - 1, 80 - h, 4, 7, night)
    rectangle(x - 1, 80 - h, 4, 4, gold)
    halo(x + 1, 82 - h, 12, 12, '#ffa94f', 0.85)
    rectangle(x, 80 - h, 2, 4, paper)
    rectangle(x - 2, 79 - h, 6, 2, night)
  }
  path('M0 74h64v1h55v2h45v2h38v3H0ZM600 75h-52v-2h-22v2h-30v1h-34v2h-45v3h183Z', '#060c1c')
  save(
    'river',
    'Lucknow at dusk',
    'Domes, towers and the silhouette of Rumi Darwaza reflected in the Gomti River.',
    84,
  )
}
riverside()
