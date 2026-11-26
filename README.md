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
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&amp;weight=600&amp;size=18&amp;pause=1000&amp;color=8B9CF6&amp;center=true&amp;vCenter=true&amp;width=650&amp;lines=WhatsApp+Multi-Device+for+Node.js;Audio+Sticker+Support;Built+by+FynixorStudio" alt="Animated introduction">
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
  <a href="./docs/id/index.md">≡ƒç«≡ƒç⌐ Dokumentasi</a> ΓÇó
  <a href="./docs/en/index.md">≡ƒç¼≡ƒçº English</a> ΓÇó
  <a href="./EXPERIMENTAL.md">Experimental Features</a>
</p>

---

## ≡ƒôû Tentang Proyek

**fynixor-baileys** adalah distribusi Baileys untuk Node.js (ESM) yang digunakan untuk membangun bot WhatsApp multi-device, dengan dukungan pengiriman audio sticker melalui `sendStAudioMessage`.

Proyek ini dikembangkan dan dipelihara oleh **FynixorStudio** sebagai fork dengan beberapa pengembangan tambahan. Salah satu pembeda utamanya adalah bridge kripto dan app-state lokal bernama `fynixor-bridge`, yang ditulis menggunakan JavaScript murni tanpa ketergantungan pada modul WASM terpisah.

> [!NOTE]
> Paket ini belum tersedia di npm registry. Instalasi dilakukan langsung melalui GitHub.

## Γ£¿ Features

- ≡ƒñû **WhatsApp Multi-device** ΓÇö Membangun bot WhatsApp dengan dukungan multi-device.
- ≡ƒöè **Audio Sticker** ΓÇö Mengirim sticker animasi dengan suara melalui `sendStAudioMessage`.
- ≡ƒÄ¿ **Interactive Messages** ΓÇö Mendukung Button, ButtonV2, Carousel, AIRich, dan Toolkit.
- ≡ƒöÉ **Local Crypto Bridge** ΓÇö Menggunakan `fynixor-bridge` untuk kebutuhan kripto dan app-state.
- ≡ƒôª **ESM Distribution** ΓÇö Menggunakan modul JavaScript modern.
- ≡ƒº⌐ **TypeScript Definitions** ΓÇö Menyediakan definisi tipe bawaan.
- ≡ƒº¬ **Experimental Features** ΓÇö Status fitur eksperimental dijelaskan secara transparan.

## ≡ƒ¢á∩╕Å Tech Stack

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

## ≡ƒôï Requirements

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

## ≡ƒôÑ Installation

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

## ≡ƒÜÇ Quick Start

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
await sock.sendMessage('628123456789@s.whatsapp.net', {
    text: 'Halo dari fynixor-baileys'
})
```

## ≡ƒöè Audio Sticker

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
4. Video dikonversi menjadi animated WebP berukuran 512├ù512 menggunakan FFmpeg.
5. Image dikonversi menjadi WebP menggunakan `sharp` atau `@napi-rs/image`.
6. Audio yang bukan Ogg/Opus atau MP4/M4A dikonversi menjadi Ogg/Opus 64k.
7. Audio dikirim dengan `ptt: false`, bukan sebagai voice note.

> [!WARNING]
> Library tidak mengatur FPS maupun memotong durasi video. Jika membutuhkan durasi dan FPS tertentu, proses file sumber terlebih dahulu menggunakan FFmpeg.

### Public Helper

```js
import { prepareAudioStickerMessage } from 'fynixor-baileys'
```

## ≡ƒº⌐ Main Exports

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

## ≡ƒôé Repository Structure

```text
fynixor-baileys/
Γö£ΓöÇΓöÇ src/
Γöé   Γö£ΓöÇΓöÇ Socket/
Γöé   Γö£ΓöÇΓöÇ Utils/
Γöé   Γö£ΓöÇΓöÇ Types/
Γöé   Γö£ΓöÇΓöÇ Store/
Γöé   Γö£ΓöÇΓöÇ Defaults/
Γöé   Γö£ΓöÇΓöÇ WABinary/
Γöé   Γö£ΓöÇΓöÇ WAM/
Γöé   Γö£ΓöÇΓöÇ WAUSync/
Γöé   Γö£ΓöÇΓöÇ MessageBuilder/
Γöé   Γö£ΓöÇΓöÇ Voip/
Γöé   Γö£ΓöÇΓöÇ Signal/
Γöé   Γö£ΓöÇΓöÇ index.js
Γöé   ΓööΓöÇΓöÇ index.d.ts
Γö£ΓöÇΓöÇ WAProto/
Γö£ΓöÇΓöÇ vendor/
Γöé   ΓööΓöÇΓöÇ fynixor-bridge/
Γö£ΓöÇΓöÇ docs/
Γöé   Γö£ΓöÇΓöÇ id/
Γöé   Γö£ΓöÇΓöÇ en/
Γöé   ΓööΓöÇΓöÇ assets/
Γö£ΓöÇΓöÇ script/
Γö£ΓöÇΓöÇ test/
Γö£ΓöÇΓöÇ .github/
Γö£ΓöÇΓöÇ engine-requirements.js
Γö£ΓöÇΓöÇ EXPERIMENTAL.md
Γö£ΓöÇΓöÇ LICENSE
Γö£ΓöÇΓöÇ package.json
ΓööΓöÇΓöÇ README.md
```

### Core Directories

- `Socket/` ΓÇö Implementasi socket dan pengiriman pesan.
- `Utils/` ΓÇö Helper, authentication, media, crypto, dan audio sticker.
- `Types/` ΓÇö Definisi tipe socket, message, dan state.
- `Store/` ΓÇö In-memory store.
- `MessageBuilder/` ΓÇö Builder pesan interaktif.
- `WABinary/`, `WAM/`, `WAUSync/` ΓÇö Binary encoding, MEX, dan USync.
- `Signal/`, `Voip/` ΓÇö Signal cryptography dan voice/call.
- `WAProto/` ΓÇö Definisi protobuf WhatsApp.
- `vendor/fynixor-bridge/` ΓÇö Bridge lokal.

## ≡ƒº¬ Testing

Jalankan test menggunakan:

```bash
npm test
```

Perintah tersebut menggunakan Node.js built-in test runner:

```bash
node --test "test/*.test.js"
```

Untuk menguji jalur pemrosesan media, instal dependency opsional terlebih dahulu.

## ≡ƒº¼ Experimental Features

Tidak semua fitur hasil rekonstruksi memiliki tingkat verifikasi yang sama.

Status fitur dijelaskan dalam [`EXPERIMENTAL.md`](./EXPERIMENTAL.md).

| Status | Meaning |
|---|---|
| ≡ƒƒó Live | Pernah dijalankan ke server WhatsApp |
| ≡ƒƒí Offline | Diverifikasi secara lokal |
| ≡ƒö╡ Derived | Struktur diambil dari bundle, belum dijalankan |

## ≡ƒôÜ Documentation

<p align="center">

| Language | Documentation |
|---|---|
| ≡ƒç«≡ƒç⌐ Indonesia | [Read Documentation](./docs/id/index.md) |
| ≡ƒç¼≡ƒçº English | [Read Documentation](./docs/en/index.md) |

</p>

Additional guides:

- [Getting Started ΓÇö Indonesia](./docs/id/getting-started.md)
- [Getting Started ΓÇö English](./docs/en/getting-started.md)
- [Experimental Features](./EXPERIMENTAL.md)

## ΓÜû∩╕Å License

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
