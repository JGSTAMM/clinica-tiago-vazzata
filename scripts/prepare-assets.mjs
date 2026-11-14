import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const uploadedDir = 'C:/Users/Admin/.gemini/antigravity/brain/ae19e016-5bd1-4842-944c-a846dcd5b043/.user_uploaded'
const publicDir = path.resolve('public')
const imagesDir = path.join(publicDir, 'images')

fs.mkdirSync(imagesDir, { recursive: true })

const imageMap = [
  { file: 'media_1794590397121_1caf5a3f.jpg', dest: 'instagram-feed.jpg' },
  { file: 'media_1794590409507_f2128318.jpg', dest: 'instagram-header.jpg' },
  { file: 'media_1794590419888_dcbcad28.jpg', dest: 'dra-daiane-quem-sou.jpg' },
  { file: 'media_1794590429177_ed8ab2ff.jpg', dest: 'clareamento-antes-depois.jpg' },
  { file: 'media_1794590438987_a31770c7.jpg', dest: 'clareamento-duvidas.jpg' },
  { file: 'media_1794590448783_eeea741b.jpg', dest: 'dra-daiane-espelho.jpg' },
  { file: 'media_1794590467004_debc22a6.jpg', dest: 'escovacao-espelho.jpg' },
  { file: 'media_1794590472752_2fa47f6f.jpg', dest: 'checklist-escovacao.jpg' },
  { file: 'media_1794590488613_5dd90091.png', dest: 'instagram-links-popup.png' },
  { file: 'media_1794590530145_38a5e948.jpg', dest: 'dra-daiane-mesa.jpg' },
  { file: 'media_1794590540502_84035030.jpg', dest: 'fachada-consultorio.jpg' },
  { file: 'media_1794590553586_d506102d.jpg', dest: 'dra-daiane-lembrete.jpg' },
  { file: 'media_1794590562236_6bef0120.jpg', dest: 'totem-noturno.jpg' },
]

for (const item of imageMap) {
  const src = path.join(uploadedDir, item.file)
  const dest = path.join(imagesDir, item.dest)
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest)
    console.log(`Copied ${item.file} -> ${item.dest}`)
  } else {
    console.warn(`Source not found: ${src}`)
  }
}

// Create dedicated Avatar portrait (cropped square)
const mesaPath = path.join(imagesDir, 'dra-daiane-mesa.jpg')
if (fs.existsSync(mesaPath)) {
  await sharp(mesaPath)
    .extract({ left: 160, top: 120, width: 440, height: 440 })
    .resize(400, 400)
    .jpeg({ quality: 90 })
    .toFile(path.join(imagesDir, 'dra-daiane-avatar.jpg'))
  console.log('Created dra-daiane-avatar.jpg')
}

// Generate OpenGraph Panoramic (1200x630, < 250 KB)
// We composite the desk photo with clinic brand info
const ogSvgOverlay = Buffer.from(`
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1C1512" />
      <stop offset="50%" stop-color="#2A201B" />
      <stop offset="100%" stop-color="#721828" />
    </linearGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#DFC17B" />
      <stop offset="100%" stop-color="#C5A059" />
    </linearGradient>
  </defs>
  
  <!-- Background with subtle vignette -->
  <rect width="1200" height="630" fill="url(#bg)" />
  <rect x="0" y="0" width="1200" height="630" fill="black" opacity="0.15" />
  
  <!-- Subtle border accent -->
  <rect x="24" y="24" width="1152" height="582" rx="20" fill="none" stroke="url(#gold)" stroke-width="2" opacity="0.4" />
  
  <!-- Left Side Badges & Titles -->
  <g transform="translate(64, 90)">
    <!-- Badge CRO -->
    <rect x="0" y="0" width="230" height="38" rx="19" fill="#C5A059" fill-opacity="0.2" stroke="#C5A059" stroke-width="1.5" />
    <text x="115" y="24" fill="#DFC17B" font-family="system-ui, sans-serif" font-size="16" font-weight="bold" text-anchor="middle" letter-spacing="1">CRO/SC 24960</text>
    
    <!-- Title -->
    <text x="0" y="90" fill="#FAF7F2" font-family="Georgia, serif" font-size="52" font-weight="bold">Dra. Daiane Medeiros</text>
    <text x="0" y="140" fill="#DFC17B" font-family="system-ui, sans-serif" font-size="26" font-weight="600">Cirurgiã-Dentista • Passo de Torres / Torres</text>
    
    <!-- Specialities List -->
    <text x="0" y="200" fill="#EAE1D1" font-family="system-ui, sans-serif" font-size="20">✦ Clínica Geral &amp; Endodontia Mecanizada (Canal)</text>
    <text x="0" y="238" fill="#EAE1D1" font-family="system-ui, sans-serif" font-size="20">✦ Clareamento Dental a Laser &amp; Estética do Sorriso</text>
    <text x="0" y="276" fill="#EAE1D1" font-family="system-ui, sans-serif" font-size="20">✦ Atendimento Humanizado e Acolhedor</text>
    
    <!-- Address & WhatsApp CTA -->
    <g transform="translate(0, 330)">
      <rect x="0" y="0" width="460" height="54" rx="12" fill="#25D366" />
      <text x="230" y="34" fill="#0F0B09" font-family="system-ui, sans-serif" font-size="19" font-weight="bold" text-anchor="middle">Agendar Consulta: (51) 99778-6269</text>
    </g>
    
    <text x="0" y="420" fill="#AFA8A3" font-family="system-ui, sans-serif" font-size="16">📍 R. Nereu Ramos, 179 - Sala 01 - Centro • Passo de Torres/SC</text>
    <text x="0" y="450" fill="#B89D73" font-family="system-ui, sans-serif" font-size="14">Desenvolvido com excelência por Pixirica Tecnologias</text>
  </g>
</svg>
`)

// We will render the desk photo inside a circular or framed area on the right
const doctorPortraitBuffer = await sharp(mesaPath)
  .extract({ left: 140, top: 80, width: 480, height: 600 })
  .resize(460, 575, { fit: 'cover' })
  .toBuffer()

const ogCoverDest = path.join(imagesDir, 'og-cover.jpg')
await sharp(ogSvgOverlay)
  .composite([
    {
      input: doctorPortraitBuffer,
      top: 28,
      left: 700,
    },
  ])
  .jpeg({ quality: 86, progressive: true })
  .toFile(ogCoverDest)

const ogCoverStat = fs.statSync(ogCoverDest)
console.log(`Generated og-cover.jpg: ${ogCoverStat.size} bytes (< 250 KB target: ${ogCoverStat.size < 250 * 1024 ? 'PASS' : 'FAIL'})`)

// Generate OpenGraph Square (600x600, < 150 KB)
const ogSquareSvg = Buffer.from(`
<svg width="600" height="600" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgSq" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1C1512" />
      <stop offset="100%" stop-color="#721828" />
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#bgSq)" />
  <rect x="16" y="16" width="568" height="568" rx="20" fill="none" stroke="#C5A059" stroke-width="2" opacity="0.5" />
  
  <text x="300" y="420" fill="#FAF7F2" font-family="Georgia, serif" font-size="32" font-weight="bold" text-anchor="middle">Dra. Daiane Medeiros</text>
  <text x="300" y="455" fill="#DFC17B" font-family="system-ui, sans-serif" font-size="17" font-weight="600" text-anchor="middle">CRO/SC 24960 • Passo de Torres / Torres</text>
  <text x="300" y="490" fill="#EAE1D1" font-family="system-ui, sans-serif" font-size="15" text-anchor="middle">Clínica Geral &amp; Endodontia Mecanizada</text>
  
  <rect x="120" y="515" width="360" height="42" rx="21" fill="#25D366" />
  <text x="300" y="542" fill="#0F0B09" font-family="system-ui, sans-serif" font-size="16" font-weight="bold" text-anchor="middle">WhatsApp: (51) 99778-6269</text>
</svg>
`)

const portraitSquare = await sharp(mesaPath)
  .extract({ left: 160, top: 120, width: 440, height: 440 })
  .resize(300, 300)
  .toBuffer()

const ogSquareDest = path.join(imagesDir, 'og-square.jpg')
await sharp(ogSquareSvg)
  .composite([
    {
      input: portraitSquare,
      top: 60,
      left: 150,
    },
  ])
  .jpeg({ quality: 84, progressive: true })
  .toFile(ogSquareDest)

const ogSquareStat = fs.statSync(ogSquareDest)
console.log(`Generated og-square.jpg: ${ogSquareStat.size} bytes (< 150 KB target: ${ogSquareStat.size < 150 * 1024 ? 'PASS' : 'FAIL'})`)

// Generate Favicon and App Icons
const toothIconSvg = Buffer.from(`
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="toothGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#C5A059" />
      <stop offset="100%" stop-color="#721828" />
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="110" fill="#1C1512" />
  <path d="M176 100 C 130 100, 96 140, 96 190 C 96 250, 130 330, 180 430 C 200 470, 225 430, 235 370 C 245 310, 267 310, 277 370 C 287 430, 312 470, 332 430 C 382 330, 416 250, 416 190 C 416 140, 382 100, 336 100 C 300 100, 275 125, 256 140 C 237 125, 212 100, 176 100 Z" fill="url(#toothGrad)" />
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
  .toFile(path.join(publicDir, 'favicon.ico'))

console.log('Generated icon.png, apple-touch-icon.png, and favicon.ico')
