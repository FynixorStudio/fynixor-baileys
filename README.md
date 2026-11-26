# fynixor-baileys

<p align="center">
  <img src="./docs/assets/fynixor-baileys-banner.svg" alt="fynixor-baileys banner" width="100%">
</p>

<p align="center">
  <a href="https://github.com/FynixorStudio/fynixor-baileys">
    <img src="./docs/assets/fynixor-baileys-logo.svg" width="100" alt="Fynixor logo">
  </a>
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=18&pause=1000&color=8B9CF6&center=true&vCenter=true&width=650&lines=WhatsApp+Multi-Device+for+Node.js;Audio+Sticker+Support;Built+by+FynixorStudio" alt="Animated introduction">
</p>

<p align="center">
  <strong>A maintained Baileys distribution with audio sticker support.</strong>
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
  <a href="./EXPERIMENTAL.md">Experimental Features</a>
</p>

---

## 📖 Tentang Proyek

**fynixor-baileys** adalah distribusi Baileys untuk Node.js (ESM) yang digunakan untuk membangun bot WhatsApp multi-device, dengan dukungan pengiriman audio sticker melalui `sendStAudioMessage`.

Proyek ini dikembangkan dan dipelihara oleh **FynixorStudio** sebagai fork dengan beberapa pengembangan tambahan. Salah satu pembeda utamanya adalah bridge kripto dan app-state lokal bernama `fynixor-bridge`, yang ditulis menggunakan JavaScript murni tanpa ketergantungan pada modul WASM terpisah.

> [!NOTE]
> Paket ini belum tersedia di npm registry. Instalasi dilakukan langsung melalui GitHub.

## ✨ Features

- 🤖 **WhatsApp Multi-device** — Membangun bot WhatsApp dengan dukungan multi-device.
- 🔊 **Audio Sticker** — Mengirim sticker animasi dengan suara melalui `sendStAudioMessage`.
- 🎨 **Interactive Messages** — Mendukung Button, ButtonV2, Carousel, AIRich, dan Toolkit.
- 🔐 **Local Crypto Bridge** — Menggunakan `fynixor-bridge` untuk kebutuhan kripto dan app-state.
- 📦 **ESM Distribution** — Menggunakan modul JavaScript modern.
- 🧩 **TypeScript Definitions** — Menyediakan definisi tipe bawaan.
- 🧪 **Experimental Features** — Status fitur eksperimental dijelaskan secara transparan.

## 🛠️ Tech Stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=nodejs,js,git,github" alt="Technology stack">
</p>

| Component | Description |
|---|---|
| Node.js | Runtime |
| JavaScript | Implementasi library |
| ESM | Module system |
| TypeScript definitions | Type declarations |
| protobufjs | Protobuf |
| fynixor-bridge | Local crypto and app-state bridge |

## 📋 Requirements

| Requirement | Version |
|---|---|
| Node.js | >= 20.0.0 |
| Module system | ESM |
| Package manager | npm |

Untuk fitur konversi audio sticker, diperlukan dependency tambahan:

- `sharp`
- `fluent-ffmpeg`
- Binary FFmpeg

Dependency media tersebut bersifat opsional dan tidak dipasang secara otomatis.

## 📥 Installation

### GitHub Installation

Jalankan perintah berikut dari project Node.js kamu:

```bash
npm install github:FynixorStudio/fynixor-baileys
```

### Optional Media Dependencies

Untuk menggunakan fitur konversi media audio sticker:

```bash
npm install sharp fluent-ffmpeg ffmpeg-static
```

`ffmpeg-static` merupakan salah satu cara menyediakan binary FFmpeg. Kamu juga bisa menggunakan FFmpeg yang sudah terpasang di sistem.

### Install From Source

```bash
git clone https://github.com/FynixorStudio/fynixor-baileys.git

cd fynixor-baileys

npm install
```

> [!IMPORTANT]
> Pastikan project konsumen menggunakan ESM melalui `"type": "module"` atau ekstensi `.mjs`.

## 🚀 Quick Start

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

### Send a Text Message

```js
await sock.sendMessage(jid, {
    text: 'Halo dari fynixor-baileys'
})
```

## 🔊 Audio Sticker

<details>
<summary><strong>What is Audio Sticker?</strong></summary>

Audio sticker merupakan pesan sticker animasi yang dikirim bersama audio sebagai `audioStickerMessage`.

Fitur ini menggunakan kombinasi media visual dan audio yang diproses sebelum dikirim ke WhatsApp.

</details>

### Processing Flow

<p align="center">
  <img src="./docs/assets/audio-sticker-flow.svg" alt="Audio sticker processing flow" width="100%">
</p>

### Usage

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

### Supported Content

| Property | Description |
|---|---|
| `sticker` | Sticker visual |
| `image` | Image source |
| `video` | Video source |
| `audio` | Audio buffer |
| `audioUrl` | Audio URL |
| `stickerOptions` | Sticker configuration |
| `audioOptions` | Audio configuration |

**Validation rules:**

1. Harus menyediakan tepat satu dari `sticker`, `image`, atau `video`.
2. Harus menyediakan `audio` atau `audioUrl`.
3. `stickerOptions.mimetype` hanya mendukung `image/webp` atau `application/was`.
4. Video dikonversi menjadi animated WebP berukuran 512×512 menggunakan FFmpeg.
5. Image dikonversi menjadi WebP menggunakan `sharp` atau `@napi-rs/image`.
6. Audio yang bukan Ogg/Opus atau MP4/M4A dikonversi menjadi Ogg/Opus 64k.
7. Audio dikirim dengan `ptt: false`, bukan sebagai voice note.

> [!WARNING]
> Library tidak mengatur FPS maupun memotong durasi video. Jika membutuhkan durasi dan FPS tertentu, proses file sumber terlebih dahulu menggunakan FFmpeg.

### Public Helper

```js
import { prepareAudioStickerMessage } from 'fynixor-baileys'
```

## 🧩 Main Exports

| Export | Type | Description |
|---|---|---|
| `makeWASocket` | Function | Main socket |
| `useMultiFileAuthState` | Function | Multi-file authentication |
| `useSingleFileAuthState` | Function | Single-file authentication |
| `fetchLatestBaileysVersion` | Function | Latest version information |
| `DisconnectReason` | Object | Disconnect constants |
| `downloadMediaMessage` | Function | Media downloader |
| `proto` | Object | WhatsApp protobuf |
| `MessageBuilder` | Object | Interactive message builder |
| `Button` | Function/Class | Button builder |
| `ButtonV2` | Function/Class | Button V2 builder |
| `Carousel` | Function/Class | Carousel builder |
| `AIRich` | Function/Class | AIRich builder |
| `Toolkit` | Function/Class | Toolkit builder |
| `prepareAudioStickerMessage` | Function | Audio sticker helper |
| `makeInMemoryStore` | Function | In-memory store |
| `jidNormalizedUser` | Function | JID normalization |

### Important Socket Methods

| Method / Event | Description |
|---|---|
| `sock.sendStAudioMessage()` | Send audio sticker |
| `sock.ev.on('creds.update', ...)` | Credential update event |
| `sock.ev.on('connection.update', ...)` | Connection update event |

## 📂 Repository Structure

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

### Core Directories

- `Socket/` — Implementasi socket dan pengiriman pesan.
- `Utils/` — Helper, authentication, media, crypto, dan audio sticker.
- `Types/` — Definisi tipe socket, message, dan state.
- `Store/` — In-memory store.
- `MessageBuilder/` — Builder pesan interaktif.
- `WABinary/`, `WAM/`, `WAUSync/` — Binary encoding, MEX, dan USync.
- `Signal/`, `Voip/` — Signal cryptography dan voice/call.
- `WAProto/` — Definisi protobuf WhatsApp.
- `vendor/fynixor-bridge/` — Bridge lokal.

## 🧪 Testing

Jalankan test menggunakan:

```bash
npm test
```

Perintah tersebut menggunakan Node.js built-in test runner:

```bash
node --test "test/*.test.js"
```

Untuk menguji jalur pemrosesan media, instal dependency opsional terlebih dahulu.

## 🧬 Experimental Features

Tidak semua fitur hasil rekonstruksi memiliki tingkat verifikasi yang sama.

Status fitur dijelaskan dalam [`EXPERIMENTAL.md`](./EXPERIMENTAL.md).

| Status | Meaning |
|---|---|
| 🟢 Live | Pernah dijalankan ke server WhatsApp |
| 🟡 Offline | Diverifikasi secara lokal |
| 🔵 Derived | Struktur diambil dari bundle, belum dijalankan |

## 📚 Documentation

<p align="center">

| Language | Documentation |
|---|---|
| 🇮🇩 Indonesia | [Read Documentation](./docs/id/index.md) |
| 🇬🇧 English | [Read Documentation](./docs/en/index.md) |

</p>

Additional guides:

- [Getting Started — Indonesia](./docs/id/getting-started.md)
- [Getting Started — English](./docs/en/getting-started.md)
- [Experimental Features](./EXPERIMENTAL.md)

## ⚖️ License

Distributed under the **MIT License**.

See [LICENSE](./LICENSE) for the full license text.

Upstream attribution is retained:

`Copyright (c) 2025 Rajeh Taher/WhiskeySockets`

---

<p align="center">
  <strong>fynixor-baileys</strong>
  <br>
  Developed and maintained by FynixorStudio
  <br><br>
  <a href="https://github.com/FynixorStudio/fynixor-baileys">GitHub Repository</a>
</p>

<p align="center">
  <sub>This project is not affiliated with, sponsored, or officially endorsed by WhatsApp.</sub>
</p>
