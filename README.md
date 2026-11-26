# Fynixor Baileys

Fork Baileys dengan dukungan audio sticker dan pairing code tetap.

```bash
npm install fynixor-baileys
```

```js
import makeWASocket, { useMultiFileAuthState } from 'fynixor-baileys'

const { state, saveCreds } = await useMultiFileAuthState('./auth')
const sock = makeWASocket({ auth: state })

sock.ev.on('creds.update', saveCreds)
```

Fitur tambahan: `sendStAudioMessage` untuk mengirim audio sticker.

Lisensi: MIT.