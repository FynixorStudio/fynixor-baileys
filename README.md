# fynixor-baileys

<p align="center">
  <img src="./docs/assets/fynixor-baileys-banner.svg" alt="fynixor-baileys — WhatsApp multi-device library" width="100%">
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea043?style=for-the-badge" alt="MIT License"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/node-%3E%3D20-339933?style=for-the-badge&amp;logo=node.js&amp;logoColor=white" alt="Node.js 20 or newer"></a>
  <a href="https://github.com/FynixorStudio/fynixor-baileys/stargazers"><img src="https://img.shields.io/github/stars/FynixorStudio/fynixor-baileys?style=for-the-badge&amp;logo=github" alt="GitHub stars"></a>
  <a href="https://github.com/FynixorStudio/fynixor-baileys/commits/main"><img src="https://img.shields.io/github/last-commit/FynixorStudio/fynixor-baileys?style=for-the-badge" alt="Last commit"></a>
</p>

**Distribusi Baileys untuk Node.js (ESM) untuk membangun bot WhatsApp multi-device**, dengan dukungan audio sticker melalui `sendStAudioMessage`.

Fork ini dikelola oleh **FynixorStudio**. Selain dukungan audio sticker, proyek ini menggunakan bridge kripto dan app-state lokal bernama `fynixor-bridge` yang ditulis dalam JavaScript, sehingga tidak memerlukan modul WASM terpisah. Paket saat ini dipasang langsung dari GitHub dan belum dipublikasikan di npm registry.

## Fitur

<p align="right">
  <img src="./docs/assets/fynixor-baileys-logo.svg" alt="Logo fynixor-baileys" width="104">
</p>

- **WhatsApp multi-device** — membangun bot dengan penyimpanan sesi multi-file.
- **Pesan dan media** — mendukung alur pesan Baileys untuk kebutuhan bot, grup, newsletter, komunitas, dan status.
- **Pesan interaktif** — menyediakan builder seperti `Button`, `ButtonV2`, `Carousel`, `AIRich`, dan `Toolkit`.
- **Audio sticker** — mengirim sticker visual dengan audio melalui `sendStAudioMessage`.
- **Bridge lokal** — memakai `fynixor-bridge` untuk kebutuhan kripto dan app-state.
- **Status fitur transparan** — fitur hasil rekonstruksi dijelaskan berdasarkan tingkat verifikasinya di `EXPERIMENTAL.md`.

## Persyaratan

- Node.js **20.0.0 atau lebih baru**.
- Project konsumen menggunakan **ESM**. Gunakan `"type": "module"` di `package.json` atau ekstensi `.mjs`.
- Untuk konversi media audio sticker, siapkan dependency opsional dan binary FFmpeg. Instalasi `ffmpeg-static` adalah salah satu pilihan; FFmpeg sistem juga dapat digunakan.

## Instalasi

Pasang langsung dari repository GitHub:

```bash
npm install github:FynixorStudio/fynixor-baileys
```

Untuk jalur konversi media audio sticker, pasang dependency opsional:

```bash
npm install sharp fluent-ffmpeg ffmpeg-static
```

`sharp`, `fluent-ffmpeg`, dan binary FFmpeg merupakan kebutuhan opsional untuk pemrosesan media tertentu. Tanpa dependency atau binary yang sesuai, proses konversi media tidak tersedia.

Alternatif jika ingin mengambil source:

```bash
git clone https://github.com/FynixorStudio/fynixor-baileys.git
cd fynixor-baileys
npm install
```

## Quick start

Contoh berikut menggunakan export yang telah diverifikasi dari paket:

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

Setelah socket terhubung, contoh pengiriman pesan teks:

```js
await sock.sendMessage('628123456789@s.whatsapp.net', {
  text: 'Halo dari fynixor-baileys'
})
```

> [!IMPORTANT]
> Contoh JID di atas hanya placeholder. Simpan kredensial dan session WhatsApp secara privat; jangan commit folder autentikasi ke repository.

`printQRInTerminal` sudah deprecated pada fork ini. Gunakan event `connection.update` dan tangani nilai `qr` seperti pada contoh.

## Audio sticker

`sendStAudioMessage(jid, content, options?)` mengirim pesan audio sticker dan mengembalikan `Promise<proto.WebMessageInfo>`.

Konten harus memiliki **tepat satu** sumber visual (`sticker`, `image`, atau `video`) dan **satu** sumber audio (`audio` atau `audioUrl`). `stickerOptions.mimetype` yang didukung adalah `image/webp` atau `application/was`; nilai default-nya `image/webp`.

<p align="center">
  <img src="./docs/assets/audio-sticker-flow.svg" alt="Diagram proses audio sticker: sumber visual dan audio diproses menjadi satu pesan audio sticker" width="100%">
</p>

Contoh menggunakan file video dan audio:

```js
import { readFile } from 'node:fs/promises'

const jid = '628123456789@s.whatsapp.net'
const video = await readFile('./media/video.mp4')
const audio = await readFile('./media/suara.ogg')

await sock.sendStAudioMessage(jid, { video, audio })
```

Perilaku pemrosesan:

- `video` dikonversi menjadi animated WebP berukuran 512×512 melalui FFmpeg (`libwebp_anim`).
- `image` dikonversi ke WebP menggunakan `sharp` atau `@napi-rs/image`; sumber video juga dapat menjadi animated WebP 512×512.
- `sticker` digunakan apa adanya dan diharapkan sudah berupa WebP.
- Audio Ogg/Opus atau MP4/M4A digunakan apa adanya. Format audio lain dikonversi ke Ogg/Opus 64k melalui FFmpeg.
- Audio dikirim dengan `ptt: false`, bukan sebagai voice note. `stickerSentTs` diisi dengan `Date.now()` jika belum tersedia.

> [!NOTE]
> Library tidak memotong durasi dan tidak mengatur FPS. Jika membutuhkan durasi atau frame rate tertentu, proses file sumber terlebih dahulu menggunakan FFmpeg.

## Export utama

| Export | Keterangan |
| --- | --- |
| `makeWASocket` | Default export untuk membuat socket |
| `useMultiFileAuthState` | Penyimpanan state autentikasi multi-file |
| `useSingleFileAuthState` | Penyimpanan state autentikasi satu file |
| `fetchLatestBaileysVersion` | Mengambil versi Baileys terbaru |
| `DisconnectReason` | Konstanta alasan disconnect |
| `downloadMediaMessage` | Mengunduh media dari pesan |
| `proto` | Export protokol WhatsApp |
| `MessageBuilder` | Kumpulan message builder |
| `Button`, `ButtonV2`, `Carousel`, `AIRich`, `Toolkit` | Builder pesan interaktif |
| `prepareAudioStickerMessage` | Helper persiapan audio sticker |
| `makeInMemoryStore` | Membuat in-memory store |
| `jidNormalizedUser` | Normalisasi JID pengguna |

Method socket tambahan yang menjadi fitur utama fork ini:

```ts
sock.sendStAudioMessage(jid, content, options?)
```

Event socket yang digunakan pada contoh Quick start:

- `creds.update`
- `connection.update`

## Struktur proyek

| Path | Peran |
| --- | --- |
| `src/` | Source library, entry point, socket, utilities, types, store, dan message builder |
| `WAProto/` | Definisi dan export protobuf WhatsApp |
| `vendor/fynixor-bridge/` | Implementasi bridge lokal |
| `docs/id/`, `docs/en/` | Dokumentasi Bahasa Indonesia dan Inggris |
| `docs/assets/` | Aset visual dokumentasi dan README |
| `script/` | Script maintenance dan verifikasi |
| `test/` | Pengujian menggunakan Node.js test runner |
| `EXPERIMENTAL.md` | Status fitur eksperimental |

## Dokumentasi

- [Panduan Bahasa Indonesia](./docs/id/index.md)
- [English documentation](./docs/en/index.md)
- [Getting started — Indonesia](./docs/id/getting-started.md)
- [Getting started — English](./docs/en/getting-started.md)
- [Status fitur eksperimental](./EXPERIMENTAL.md)

Fitur eksperimental dikelompokkan berdasarkan status verifikasi:

- **Live** — pernah dijalankan ke server WhatsApp.
- **Offline** — diverifikasi secara lokal.
- **Derived** — bentuknya diturunkan dari bundle, tetapi belum dijalankan.

## Pengembangan dan pengujian

Jalankan test suite:

```bash
npm test
```

Test menggunakan Node.js test runner melalui `node --test "test/*.test.js"`. Pada verifikasi repository, seluruh 80 test lulus dengan dependency media opsional terpasang. Tiga test media memerlukan dependency opsional tersebut; hasil pengujian tanpa dependency itu dapat berbeda.

## Lisensi

Proyek ini menggunakan lisensi [MIT](./LICENSE). Atribusi lisensi upstream Baileys tetap dipertahankan sesuai file `LICENSE` (`Copyright (c) 2025 Rajeh Taher/WhiskeySockets`).

Proyek ini merupakan proyek independen dan **tidak berafiliasi, disponsori, atau didukung oleh WhatsApp**. WhatsApp adalah merek dagang dari pemiliknya masing-masing.
