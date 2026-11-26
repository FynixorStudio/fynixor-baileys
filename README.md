# fynixor-baileys

<p align="center">
  <img src="./docs/assets/fynixor-baileys-banner.svg" alt="fynixor-baileys banner" width="100%">
</p>

<p align="center">
  <a href="https://github.com/FynixorStudio/fynixor-baileys">
    <img src="./docs/assets/fynixor-baileys-logo.svg" width="100" alt="Logo fynixor-baileys">
  </a>
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&amp;weight=600&amp;size=18&amp;pause=1000&amp;color=8B9CF6&amp;center=true&amp;vCenter=true&amp;width=650&lines=WhatsApp+Multi-Device+for+Node.js;Audio+Sticker+Support;Built+by+FynixorStudio" alt="Animasi pembuka">
</p>

<p align="center">
  <strong>Distribusi Baileys dengan dukungan audio sticker.</strong>
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-2ea043?style=flat-square" alt="MIT License"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-%3E%3D20-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js 20+"></a>
  <a href="https://github.com/FynixorStudio/fynixor-baileys/stargazers"><img src="https://img.shields.io/github/stars/FynixorStudio/fynixor-baileys?style=flat-square&logo=github" alt="GitHub Stars"></a>
  <a href="https://github.com/FynixorStudio/fynixor-baileys/commits/main"><img src="https://img.shields.io/github/last-commit/FynixorStudio/fynixor-baileys?style=flat-square" alt="Last Commit"></a>
</p>

<p align="center">
  <a href="./docs/id/index.md">🇮🇩 Dokumentasi</a> •
  <a href="./docs/en/index.md">🇬🇧 English</a> •
  <a href="./EXPERIMENTAL.md">Fitur Eksperimental</a>
</p>

---

## 📖 Tentang Proyek

**fynixor-baileys** adalah distribusi Baileys untuk Node.js (ESM) yang digunakan untuk membangun bot WhatsApp multi-device, dengan dukungan pengiriman audio sticker melalui `sendStAudioMessage`.

Proyek ini dikembangkan dan dipelihara oleh **FynixorStudio** sebagai fork dengan beberapa pengembangan tambahan. Salah satu pembeda utamanya adalah bridge kripto dan app-state lokal bernama `fynixor-bridge`, yang ditulis menggunakan JavaScript murni tanpa ketergantungan pada modul WASM terpisah.

> [!NOTE]
> Paket ini belum tersedia di npm registry. Instalasi dilakukan langsung melalui GitHub.

## ✨ Fitur

- 🤖 **WhatsApp Multi-device** — Membangun bot WhatsApp dengan dukungan multi-device.
- 🔊 **Audio Sticker** — Mengirim sticker animasi dengan suara melalui `sendStAudioMessage`.
- 🎨 **Interactive Messages** — Mendukung Button, ButtonV2, Carousel, AIRich, dan Toolkit.
- 🔐 **Local Crypto Bridge** — Menggunakan `fynixor-bridge` untuk kebutuhan kripto dan app-state.
- 📦 **ESM Distribution** — Menggunakan modul JavaScript modern.
- 🧩 **TypeScript Definitions** — Menyediakan definisi tipe bawaan.
- 🧪 **Experimental Features** — Status fitur eksperimental dijelaskan secara transparan.

## 🛠️ Teknologi

<p align="center">
  <img src="https://skillicons.dev/icons?i=nodejs,js,git,github" alt="Teknologi yang dipakai">
</p>

| Komponen | Deskripsi |
|---|---|
| Node.js | Runtime |
| JavaScript | Implementasi library |
| ESM | Sistem modul |
| TypeScript definitions | Deklarasi tipe |
| protobufjs | Protobuf |
| fynixor-bridge | Bridge kripto dan app-state lokal |

## 📋 Persyaratan

| Persyaratan | Versi |
|---|---|
| Node.js | >= 20.0.0 |
| Sistem modul | ESM |
| Package manager | npm |

Untuk fitur konversi audio sticker, diperlukan dependency tambahan:

- `sharp`
- `fluent-ffmpeg`
- Binary FFmpeg

Dependency media tersebut bersifat opsional dan tidak dipasang secara otomatis.

## 📥 Instalasi

### Instalasi dari GitHub

Jalankan perintah berikut dari project Node.js kamu:

```bash
npm install github:FynixorStudio/fynixor-baileys
```

### Dependency Media Opsional

Untuk menggunakan fitur konversi media audio sticker:

```bash
npm install sharp fluent-ffmpeg ffmpeg-static
```

`ffmpeg-static` merupakan salah satu cara menyediakan binary FFmpeg. Kamu juga bisa menggunakan FFmpeg yang sudah terpasang di sistem.

### Instalasi dari Source

```bash
git clone https://github.com/FynixorStudio/fynixor-baileys.git

cd fynixor-baileys

npm install
```

> [!IMPORTANT]
> Pastikan project konsumen menggunakan ESM melalui `"type": "module"` atau ekstensi `.mjs`.

## 🚀 Mulai Cepat

Berikut contoh dasar untuk menghubungkan bot ke WhatsApp.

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

    if (connection === 'open') {
        console.log('Bot connected')
    }

    if (connection === 'close') {
        const loggedOut =
            lastDisconnect?.error?.output?.statusCode === DisconnectReason.loggedOut

        console.log(
            loggedOut
                ? 'Sesi berakhir, perlu pairing ulang'
                : 'Koneksi putus, jalankan ulang proses'
        )
    }
})
```

### Kirim Pesan Teks

```js
await sock.sendMessage('628123456789@s.whatsapp.net', {
    text: 'Halo dari fynixor-baileys'
})
```

## 🔊 Audio Sticker

<details>
<summary><strong>Apa itu audio sticker?</strong></summary>

Audio sticker merupakan pesan sticker animasi yang dikirim bersama audio sebagai `audioStickerMessage`.

Fitur ini menggunakan kombinasi media visual dan audio yang diproses sebelum dikirim ke WhatsApp.

</details>

### Alur Pemrosesan

<p align="center">
  <img src="./docs/assets/audio-sticker-flow.svg" alt="Alur pemrosesan audio sticker" width="100%">
</p>

### Penggunaan

```js
import { readFile } from 'node:fs/promises'

const jid = '628123456789@s.whatsapp.net'

const video = await readFile('./media/video.mp4')
const audio = await readFile('./media/suara.ogg')

await sock.sendStAudioMessage(jid, {
    video,
    audio
})
```

### Konten yang Didukung

| Properti | Keterangan |
|---|---|
| `sticker` | Sticker visual |
| `image` | Sumber gambar |
| `video` | Sumber video |
| `audio` | Buffer audio |
| `audioUrl` | URL audio |
| `stickerOptions` | Konfigurasi sticker |
| `audioOptions` | Konfigurasi audio |

**Aturan validasi:**

1. Harus menyediakan tepat satu dari `sticker`, `image`, atau `video`.
2. Harus menyediakan `audio` atau `audioUrl`.
3. `stickerOptions.mimetype` hanya mendukung `image/webp` atau `application/was`.
4. Video dikonversi menjadi animated WebP berukuran 512×512 menggunakan FFmpeg.
5. Image dikonversi menjadi WebP menggunakan `sharp` atau `@napi-rs/image`.
6. Audio yang bukan Ogg/Opus atau MP4/M4A dikonversi menjadi Ogg/Opus 64k.
7. Audio dikirim dengan `ptt: false`, bukan sebagai voice note.

> [!WARNING]
> Library tidak mengatur FPS maupun memotong durasi video. Jika membutuhkan durasi dan FPS tertentu, proses file sumber terlebih dahulu menggunakan FFmpeg.

### Helper Publik

```js
import { prepareAudioStickerMessage } from 'fynixor-baileys'
```

## 🧩 Export Utama

| Export | Tipe | Keterangan |
|---|---|---|
| `makeWASocket` | Fungsi | Socket utama |
| `useMultiFileAuthState` | Fungsi | Autentikasi multi-file |
| `useSingleFileAuthState` | Fungsi | Autentikasi single-file |
| `fetchLatestBaileysVersion` | Fungsi | Informasi versi terbaru |
| `DisconnectReason` | Objek | Konstanta disconnect |
| `downloadMediaMessage` | Fungsi | Pengunduh media |
| `proto` | Objek | Protobuf WhatsApp |
| `MessageBuilder` | Objek | Builder pesan interaktif |
| `Button` | Fungsi/Kelas | Builder tombol |
| `ButtonV2` | Fungsi/Kelas | Builder tombol V2 |
| `Carousel` | Fungsi/Kelas | Builder carousel |
| `AIRich` | Fungsi/Kelas | Builder AIRich |
| `Toolkit` | Fungsi/Kelas | Builder Toolkit |
| `prepareAudioStickerMessage` | Fungsi | Helper audio sticker |
| `makeInMemoryStore` | Fungsi | Store dalam memori |
| `jidNormalizedUser` | Fungsi | Normalisasi JID |

### Method Socket Penting

| Method / Event | Keterangan |
|---|---|
| `sock.sendStAudioMessage()` | Kirim audio sticker |
| `sock.ev.on('creds.update', ...)` | Event pembaruan kredensial |
| `sock.ev.on('connection.update', ...)` | Event pembaruan koneksi |

## 📂 Struktur Repositori

```text
fynixor-baileys/
├── src/
│   ├── Socket/
│   ├── Utils/
│   ├── Types/
│   ├── Store/
│   ├── Defaults/
│   ├── WABinary/
│   ├── WAM/
│   ├── WAUSync/
│   ├── MessageBuilder/
│   ├── Voip/
│   ├── Signal/
│   ├── index.js
│   └── index.d.ts
├── WAProto/
├── vendor/
│   └── fynixor-bridge/
├── docs/
│   ├── id/
│   ├── en/
│   └── assets/
├── script/
├── test/
├── .github/
├── engine-requirements.js
├── EXPERIMENTAL.md
├── LICENSE
├── package.json
└── README.md
```

### Direktori Utama

- `Socket/` — Implementasi socket dan pengiriman pesan.
- `Utils/` — Helper, authentication, media, crypto, dan audio sticker.
- `Types/` — Definisi tipe socket, message, dan state.
- `Store/` — In-memory store.
- `MessageBuilder/` — Builder pesan interaktif.
- `WABinary/`, `WAM/`, `WAUSync/` — Binary encoding, MEX, dan USync.
- `Signal/`, `Voip/` — Signal cryptography dan voice/call.
- `WAProto/` — Definisi protobuf WhatsApp.
- `vendor/fynixor-bridge/` — Bridge lokal.

## 🧪 Pengujian

Jalankan test menggunakan:

```bash
npm test
```

Perintah tersebut menggunakan Node.js built-in test runner:

```bash
node --test "test/*.test.js"
```

Untuk menguji jalur pemrosesan media, instal dependency opsional terlebih dahulu.

## 🧬 Fitur Eksperimental

Tidak semua fitur hasil rekonstruksi memiliki tingkat verifikasi yang sama.

Status fitur dijelaskan dalam [`EXPERIMENTAL.md`](./EXPERIMENTAL.md).

| Status | Arti |
|---|---|
| 🟢 Live | Pernah dijalankan ke server WhatsApp |
| 🟡 Offline | Diverifikasi secara lokal |
| 🔵 Derived | Struktur diambil dari bundle, belum dijalankan |

## 📚 Dokumentasi

<p align="center">

| Bahasa | Dokumentasi |
|---|---|
| 🇮🇩 Indonesia | [Baca Dokumentasi](./docs/id/index.md) |
| 🇬🇧 English | [Baca Dokumentasi](./docs/en/index.md) |

</p>

Panduan tambahan:

- [Getting Started — Indonesia](./docs/id/getting-started.md)
- [Getting Started — English](./docs/en/getting-started.md)
- [Experimental Features](./EXPERIMENTAL.md)

## ⚖️ Lisensi

Didistribusikan di bawah **lisensi MIT**.

Lihat [LICENSE](./LICENSE) untuk teks lisensi lengkap.

Atribusi upstream tetap dipertahankan:

`Copyright (c) 2025 Rajeh Taher/WhiskeySockets`

---

<p align="center">
  <strong>fynixor-baileys</strong>
  <br>
  Dikembangkan dan dipelihara oleh FynixorStudio
  <br><br>
  <a href="https://github.com/FynixorStudio/fynixor-baileys">Repositori GitHub</a>
</p>

<p align="center">
  <sub>Proyek ini tidak berafiliasi dengan, disponsori, atau disetujui secara resmi oleh WhatsApp.</sub>
</p>
