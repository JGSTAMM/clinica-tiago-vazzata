import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const uploadedDir =
  'C:/Users/Admin/.gemini/antigravity/brain/b75566e5-4c0d-4509-8b07-c38a5ab651ba/.user_uploaded'
const publicDir = path.resolve('public')
const imagesDir = path.join(publicDir, 'images')

fs.mkdirSync(imagesDir, { recursive: true })

// Remove all legacy images from public/images/ so zero old assets remain
for (const entry of fs.readdirSync(imagesDir)) {
  const fullPath = path.join(imagesDir, entry)
  if (fs.statSync(fullPath).isFile()) {
    fs.unlinkSync(fullPath)
  }
}
console.log('Cleaned legacy images in public/images/')

const imageMap = [
  { file: 'media_1795720070298_209f597f.jpg', dest: 'instagram-feed.jpg' },
  { file: 'media_1795720098912_da14a639.jpg', dest: 'totem-quem-somos.jpg' },
  { file: 'media_1795720114015_feaae715.jpg', dest: 'dr-tiago-retrato.jpg' },
  { file: 'media_1795720121079_cac0a034.jpg', dest: 'dr-tiago-atendimento.jpg' },
  { file: 'media_1795720138227_0ba61f1b.jpg', dest: 'dra-franciele-atendimento.jpg' },
  { file: 'media_1795720145740_de0ee50e.jpg', dest: 'dra-franciele-cuidado.jpg' },
  { file: 'media_1795720153575_22b3f361.jpg', dest: 'totem-compromisso.jpg' },
  { file: 'media_1795720163883_82e772bd.jpg', dest: 'fachada-clinica.jpg' },
  { file: 'media_1795720174616_fd149061.png', dest: 'instagram-header.png' },
]

for (const item of imageMap) {
  const src = path.join(uploadedDir, item.file)
  const dest = path.join(imagesDir, item.dest)
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required uploaded image: ${src}`)
  }
  fs.copyFileSync(src, dest)
  console.log(`Copied ${item.file} -> ${item.dest}`)
}

// Create dedicated square avatar for Dr. Tiago (source is 571x823)
const tiagoRetratoPath = path.join(imagesDir, 'dr-tiago-retrato.jpg')
await sharp(tiagoRetratoPath)
  .extract({ left: 95, top: 95, width: 380, height: 380 })
  .resize(400, 400)
  .jpeg({ quality: 90 })
  .toFile(path.join(imagesDir, 'dr-tiago-avatar.jpg'))
console.log('Created dr-tiago-avatar.jpg')

// Create dedicated square avatar for Dra. Franciele (source is 582x813)
const francielePath = path.join(imagesDir, 'dra-franciele-atendimento.jpg')
await sharp(francielePath)
  .extract({ left: 90, top: 80, width: 400, height: 400 })
  .resize(400, 400)
  .jpeg({ quality: 90 })
  .toFile(path.join(imagesDir, 'dra-franciele-avatar.jpg'))
console.log('Created dra-franciele-avatar.jpg')

// Extract clinic logo from instagram-header.png (712x263)
const instaHeaderPath = path.join(imagesDir, 'instagram-header.png')
await sharp(instaHeaderPath)
  .extract({ left: 0, top: 0, width: 260, height: 260 })
  .resize(256, 256)
  .png()
  .toFile(path.join(imagesDir, 'clinica-logo.png'))
console.log('Created clinica-logo.png')

// Generate OpenGraph Panoramic (1200x630, progressive JPEG < 250 KB)
const ogSvgOverlay = Buffer.from(`
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1C1512" />
      <stop offset="50%" stop-color="#2A201B" />
      <stop offset="100%" stop-color="#681827" />
    </linearGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#DFC17B" />
      <stop offset="100%" stop-color="#C5A059" />
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)" />
  <rect x="0" y="0" width="1200" height="630" fill="black" opacity="0.14" />
  <rect x="24" y="24" width="1152" height="582" rx="20" fill="none" stroke="url(#gold)" stroke-width="2" opacity="0.45" />
  <rect x="712" y="96" width="428" height="438" rx="8" fill="none" stroke="#C5A059" stroke-width="3" opacity="0.7" />

  <g transform="translate(64, 82)">
    <rect x="0" y="0" width="310" height="38" rx="19" fill="#C5A059" fill-opacity="0.2" stroke="#C5A059" stroke-width="1.5" />
    <text x="155" y="24" fill="#DFC17B" font-family="system-ui, sans-serif" font-size="16" font-weight="bold" text-anchor="middle" letter-spacing="1">EPAO 5335 • CRO/SC 9675</text>

    <text x="0" y="96" fill="#FAF7F2" font-family="Georgia, serif" font-size="52" font-weight="bold">Clínica Tiago Vazzata</text>
    <text x="0" y="144" fill="#DFC17B" font-family="system-ui, sans-serif" font-size="25" font-weight="600">Consultório Odontológico • Passo de Torres / SC</text>

    <text x="0" y="205" fill="#EAE1D1" font-family="system-ui, sans-serif" font-size="20">✦ Implantes Dentários &amp; Próteses de Alta Adaptação</text>
    <text x="0" y="243" fill="#EAE1D1" font-family="system-ui, sans-serif" font-size="20">✦ Facetas de Porcelana &amp; Reabilitação Oral</text>
    <text x="0" y="281" fill="#EAE1D1" font-family="system-ui, sans-serif" font-size="20">✦ Dr. Tiago B. Vazzata &amp; Dra. Franciele Ribas</text>

    <g transform="translate(0, 332)">
      <rect x="0" y="0" width="460" height="54" rx="12" fill="#25D366" />
      <text x="230" y="34" fill="#0F0B09" font-family="system-ui, sans-serif" font-size="19" font-weight="bold" text-anchor="middle">Agendar Avaliação: (48) 3548-0846</text>
    </g>

    <text x="0" y="424" fill="#AFA8A3" font-family="system-ui, sans-serif" font-size="16">R. Guilherme Rodrigues da Silva, 362 • Centro • Passo de Torres/SC</text>
    <text x="0" y="454" fill="#B89D73" font-family="system-ui, sans-serif" font-size="14">Desenvolvido com excelência por Pixirica Tecnologias</text>
  </g>
</svg>
`)

// Extract portrait from dr-tiago-retrato.jpg (571x823) staying above the Instagram text overlay
const doctorPortraitBuffer = await sharp(tiagoRetratoPath)
  .extract({ left: 75, top: 65, width: 420, height: 430 })
  .resize(420, 430, { fit: 'cover' })
  .toBuffer()

const ogCoverDest = path.join(imagesDir, 'og-cover.jpg')
await sharp(ogSvgOverlay)
  .composite([
    {
      input: doctorPortraitBuffer,
      top: 100,
      left: 716,
    },
  ])
  .jpeg({ quality: 86, progressive: false })
  .toFile(ogCoverDest)

const ogCoverStat = fs.statSync(ogCoverDest)
console.log(
  `Generated og-cover.jpg: ${ogCoverStat.size} bytes (< 250 KB: ${ogCoverStat.size < 250 * 1024 ? 'PASS' : 'FAIL'})`
)

// Generate OpenGraph Square (600x600, progressive JPEG < 150 KB)
const ogSquareSvg = Buffer.from(`
<svg width="600" height="600" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgSq" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1C1512" />
      <stop offset="100%" stop-color="#681827" />
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#bgSq)" />
  <rect x="16" y="16" width="568" height="568" rx="20" fill="none" stroke="#C5A059" stroke-width="2" opacity="0.5" />

  <text x="300" y="405" fill="#FAF7F2" font-family="Georgia, serif" font-size="32" font-weight="bold" text-anchor="middle">Clínica Tiago Vazzata</text>
  <text x="300" y="442" fill="#DFC17B" font-family="system-ui, sans-serif" font-size="16" font-weight="600" text-anchor="middle">EPAO 5335 • RT: Dr. Tiago Vazzata (CRO/SC 9675)</text>
  <text x="300" y="476" fill="#EAE1D1" font-family="system-ui, sans-serif" font-size="15" text-anchor="middle">Implantes • Próteses • Facetas • Reabilitação</text>

  <rect x="120" y="508" width="360" height="44" rx="22" fill="#25D366" />
  <text x="300" y="536" fill="#0F0B09" font-family="system-ui, sans-serif" font-size="16" font-weight="bold" text-anchor="middle">WhatsApp: (48) 3548-0846</text>
</svg>
`)

const portraitSquare = await sharp(tiagoRetratoPath)
  .extract({ left: 95, top: 95, width: 380, height: 380 })
  .resize(280, 280)
  .toBuffer()

const ogSquareDest = path.join(imagesDir, 'og-square.jpg')
await sharp(ogSquareSvg)
  .composite([
    {
      input: portraitSquare,
      top: 56,
      left: 160,
    },
  ])
  .jpeg({ quality: 85, progressive: false })
  .toFile(ogSquareDest)

const ogSquareStat = fs.statSync(ogSquareDest)
console.log(
  `Generated og-square.jpg: ${ogSquareStat.size} bytes (< 150 KB: ${ogSquareStat.size < 150 * 1024 ? 'PASS' : 'FAIL'})`
)

// Generate Favicon and App Icons matching burgundy (#5E1924) & geometric gold W-tooth emblem
const toothIconSvg = Buffer.from(`
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="goldEmblem" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#DFC17B" />
      <stop offset="100%" stop-color="#C5A059" />
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="112" fill="#5E1924" />
  <rect x="20" y="20" width="472" height="472" rx="96" fill="none" stroke="#C5A059" stroke-width="6" stroke-opacity="0.35" />
  <path
    d="M148 164 L214 132 L256 154 L302 126 L364 166 L328 310 L292 386 L256 300 L220 386 L184 310 Z"
    fill="none"
    stroke="url(#goldEmblem)"
    stroke-width="24"
    stroke-linejoin="round"
    stroke-linecap="round"
  />
  <path
    d="M172 178 L256 198 L340 174"
    fill="none"
    stroke="url(#goldEmblem)"
    stroke-width="18"
    stroke-linecap="round"
  />
</svg>
`)

await sharp(toothIconSvg)
  .resize(512, 512)
  .png()
  .toFile(path.join(publicDir, 'icon.png'))

await sharp(toothIconSvg)
  .resize(180, 180)
  .png()
  .toFile(path.join(publicDir, 'apple-touch-icon.png'))

await sharp(toothIconSvg)
  .resize(48, 48)
  .png()
  .toFile(path.join(publicDir, 'favicon.ico'))

console.log('Generated icon.png, apple-touch-icon.png, and favicon.ico')
