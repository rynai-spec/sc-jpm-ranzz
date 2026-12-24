# HABIBIH JPM ID 🤖

Bot WhatsApp dengan 10 fitur utama, powered by `@habibicox10/zapo-id`.

## ✨ Fitur

| Perintah | Fungsi |
|----------|--------|
| `.jpm <pesan>` | Broadcast ke semua grup |
| `.jpmtag <pesan>` | Broadcast + hidden tag semua member |
| `.jpmch <id@newsletter> <pesan>` | Kirim pesan ke channel |
| `.swgc <pesan>` | Kirim status ke semua grup |
| `.upswgc <pesan>` | Kirim status ke grup tempat command diketik |
| `.pushkontak <id> <pesan>` | Kirim pesan ke grup tertentu |
| `.cekidgc <link>` | Cek ID grup dari link invite |
| `.cekidch` | Cek ID channel (+ tombol copy) |
| `.listgc` | Daftar grup yang diikuti bot |
| `.tagall [teks]` | Tag semua member grup |
| `.privacy` | Cek/ubah privacy settings akun |
| `.ping` | Cek bot online + kecepatan respon |
| `.joingc <link>` | Join grup via link invite |
| `.savekontak <id_grup> <nama>` | Simpan nomor member grup ke file |
| `.whitelist add/del/list` | Atur grup yang boleh kena broadcast |
| `.blacklist add/del/list` | Atur grup yang dikecualikan dari broadcast |
| `.menu` | Daftar perintah |
| `.autojpm <pesan>` | Auto broadcast ke semua grup (interval di setting.js) |
| `.autojpmtag <pesan>` | Auto broadcast + hidden tag (interval di setting.js) |
| `.autojpmswgc <pesan>` | Auto status ke semua grup (interval di setting.js) |
| `.jpmswgc <pesan>` | Kirim ke semua grup + status sekaligus |
| `.stopall` | Hentikan semua fitur auto |
| `.autojoin <jumlah>` | Auto-join grup dari link tersimpan (dibatasi jumlah) |

Fitur otomatis:
- 🔗 Link grup yang di-share otomatis tersimpan rapi di `database/grouplinks.txt`
- 🤖 Bot otomatis join grup support setiap connect
- 👤 Mode `public` / `private` (diatur di `setting.js`)

## 🚀 Cara Menjalankan

```bash
npm install
node index.js
```

**Login pertama kali:** atur di `setting.js`:
- `authMethod: 'pairing'` → kode pairing muncul di console, masukin ke WhatsApp > Perangkat Tertaut > Tautkan dengan nomor telepon
- `authMethod: 'qr'` → scan QR yang muncul di console

Setelah login pertama, session tersimpan permanen — restart berikutnya langsung connect tanpa login lagi.

## 📁 Struktur

```
habibih-jpm-id/
├── index.js            # entry point
├── setting.js          # pengaturan (owner, prefix, mode, nomor bot)
├── lib/
│   ├── helper.js       # helper
│   └── grouplink.js    # auto-save link grup
├── media/menu.jpg      # foto menu
├── database/           # database link grup (otomatis)
│   └── grouplinks.txt  # daftar link bernomor
└── commands/           # tiap fitur 1 file
```

## © Copyright

**HABIBIH JPM ID** © 2026 — All rights reserved.

👤 Developer: +62 851-8157-6338
🌐 Website: https://store.servercloud.my.id

Dilarang memperjualbelikan, memodifikasi, atau mendistribusikan ulang script ini tanpa izin tertulis dari developer.

## 💰 Harga

- **Script NO ENC (source asli, full editable):** Rp 15.000

📲 Order via WhatsApp: **+62 851-8157-6338**
🌐 Website: https://store.servercloud.my.id
