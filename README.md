# fynixor-baileys

<p align="center">
  <img src="./docs/assets/fynixor-baileys-banner.svg" alt="Banner fynixor-baileys: Baileys fork dengan dukungan audio sticker" width="860">
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea043?style=for-the-badge" alt="Lisensi MIT"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/node-%3E%3D20-339933?style=for-the-badge&amp;logo=node.js&amp;logoColor=white" alt="Node.js 20 ke atas"></a>
  <a href="https://github.com/FynixorStudio/fynixor-baileys/stargazers"><img src="https://img.shields.io/github/stars/FynixorStudio/fynixor-baileys?style=for-the-badge&amp;logo=github" alt="GitHub stars"></a>
  <a href="https://github.com/FynixorStudio/fynixor-baileys/commits/main"><img src="https://img.shields.io/github/last-commit/FynixorStudio/fynixor-baileys?style=for-the-badge" alt="Commit terakhir"></a>
</p>

Distribusi Baileys untuk Node.js (ESM) yang dipakai untuk membangun bot WhatsApp multi-device, dengan dukungan audio sticker lewat `sendStAudioMessage`.

Ini fork yang dipelihara dengan bridge kripto dan app-state lokal (`fynixor-bridge`), jadi tidak bergantung pada modul wasm terpisah. Paket ini **belum dirilis di npm registry**; pasang langsung dari GitHub.

## Fitur

<img src="./docs/assets/fynixor-baileys-logo.svg" alt="Logo fynixor-baileys" width="72" align="right">

- API socket Baileys yang sudah dikenal: `makeWASocket`, `useMultiFileAuthState`, `DisconnectReason`, dan lain-lain.
- `sendStAudioMessage(jid, content)` untuk mengirim sticker beranimasi bersuara.
- Bridge `fynixor-bridge` lokal untuk `md5`, `hkdf`, turunan kunci app-state, dan `LTHashAntiTampering`.
- Deklarasi tipe TypeScript bawaan (`src/index.d.ts`).
- Fitur yang direkonstruksi dari bundle WhatsApp Web dicatat statusnya di [EXPERIMENTAL.md](./EXPERIMENTAL.md).

## Persyaratan

- Node.js 20 atau lebih baru.
- Proyek ESM (`"type": "module"` di `package.json`, atau file `.mjs`).
- Untuk konversi media (video → animated WebP): `sharp`, `fluent-ffmpeg`, dan binary ffmpeg, misalnya `ffmpeg-static`. Semuanya adalah *optional peer dependencies*.

## Instalasi

```sh
npm install github:FynixorStudio/fynixor-baileys
```

Untuk audio sticker dari file MP4, tambahkan dependency media:

```sh
npm install sharp fluent-ffmpeg ffmpeg-static
```

Atau, kalau mau mengikuti perkembangan kode langsung:

```sh
git clone https://github.com/FynixorStudio/fynixor-baileys.git
cd fynixor-baileys
npm install
```

## Quick start

Contoh koneksi awal dengan QR:

```js
import makeWASocket, {
    DisconnectReason,
    fetchLatestBaileysVersion,
    useMultiFileAuthState
} from 'fynixor-baileys'

const { state, saveCreds } = await useMultiFileAuthState('./auth')
const { version } = await fetchLatestBaileysVersion()

const sock = makeWASocket({
    version,
    auth: state,
    browser: ['Fynixor', 'Chrome', '1.0.0']
})

sock.ev.on('creds.update', saveCreds)

sock.ev.on('connection.update', ({ connection, lastDisconnect, qr }) => {
    if (qr) console.log('Scan QR ini:', qr)
    if (connection === 'open') console.log('Bot connected')
    if (connection === 'close') {
        const loggedOut = lastDisconnect?.error?.output?.statusCode === DisconnectReason.loggedOut
        console.log(loggedOut ? 'Sesi berakhir, perlu pairing ulang' : 'Koneksi putus, jalankan ulang proses')
    }
})
```

## Audio sticker

`sendStAudioMessage(jid, content)` menerima **tepat satu** dari `sticker`, `image`, atau `video`, plus `audio` (Buffer/URL) atau `audioUrl`.

```js
import { readFile } from 'node:fs/promises'

const jid = '628123456789@s.whatsapp.net'
const video = await readFile('./media/video.mp4')
const audio = await readFile('./media/suara.ogg')

await sock.sendStAudioMessage(jid, { video, audio })
```

Yang terjadi di belakang layar:

- `video` dikonversi jadi animated WebP 512×512.
- `audio` dipakai apa adanya kalau sudah Ogg/Opus atau MP4; kalau bukan, dikonversi ke Ogg/Opus lewat ffmpeg.
- `stickerOptions` dan `audioOptions` diteruskan ke prepare media.

Kalau durasi atau frame rate perlu dibatasi (misalnya 5 detik @ 12 fps), lakukan pada file sumber sebelum memanggil `sendStAudioMessage`.

## Gambaran alur

<p align="center">
  <img src="./docs/assets/audio-sticker-flow.svg" alt="Alur MP4 dan audio menjadi audio sticker lewat sendStAudioMessage" width="780">
</p>

## Dokumentasi

- [Panduan Bahasa Indonesia](./docs/id/index.md)
- [English guide](./docs/en/index.md)
- [Status fitur eksperimental](./EXPERIMENTAL.md)

## Pengembangan

```sh
npm test
```

## Lisensi

MIT — lihat [LICENSE](./LICENSE). Atribusi upstream Baileys tetap dipertahankan. Proyek ini tidak berafiliasi dengan WhatsApp.
