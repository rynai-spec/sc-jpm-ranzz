// ═══════════════════════════════════════════
//  🤖 HABIBIH JPM ID — SETTING BOT
//  Edit sesuai kebutuhan, lalu restart bot
// ═══════════════════════════════════════════
module.exports = {

    // ── 👤 IDENTITAS ─────────────────────────
    owner: ['6285181576338'],          // Nomor owner (format: 628xxx, tanpa +)
    botName: 'Habibih JPM ID',         // Nama bot
    developer: '+62 851-8157-6338',   // Tampil di menu
    website: 'https://store.servercloud.my.id',
    prefix: '.',                       // Prefix command

    // ── 🔑 LOGIN ─────────────────────────────
    pairingCode: 'HABBYFAM',           // Kode pairing custom (tanpa huruf I dan O)
    sessionId: 'habibih-jpm-1',        // Ganti kalau mau multi-bot
    botNumber: '6285181576338',        // Nomor bot untuk pairing (kosongkan = pakai env/QR)
    authMethod: 'pairing',             // 'pairing' (kode ke HP) | 'qr' (scan di console)

    // ── 🛡️ MODE & FILTER ─────────────────────
    mode: 'public',                    // 'public' = respon semua orang | 'private' = cuma owner
    autoJoin: true,                    // Auto-join grup dari link yang di-share orang
    bannedWords: [                     // Kata terlarang di nama grup → link DI-SKIP total
        '18+', 'bokep', 'porn', 'xxx', 'sex', 'mesum', 'ngentot',
        'judol', 'judi', 'slot', 'gacor', 'maxwin', 'togel', 'casino', 'dewasa'
    ],

    // ── ⏱️ JEDA ANTAR GRUP (detik) ────────────
    // Makin besar makin aman dari banned
    delayJpm: 3,                       // .jpm & .autojpm
    delayJpmtag: 4,                    // .jpmtag & .autojpmtag
    delaySwgc: 3,                      // .swgc, .autojpmswgc & .jpmswgc
    delayPushkontak: 3,                // .pushkontak
    delayAutojoin: 2,                  // .autojoin & auto-join link share

    // ── 🔁 INTERVAL AUTO-BROADCAST (detik) ───
    intervalAutojpm: 60,               // .autojpm
    intervalAutojpmtag: 60,            // .autojpmtag
    intervalAutojpmswgc: 60,           // .autojpmswgc

    // ── 📢 QUOTE STATUS DI MENU ──────────────
    // Isi untuk tampilkan header "WhatsApp • Status" di menu (kosongkan = mati)
    channelId: '120363421412174731@newsletter', // ID channel (lihat via .cekidch)
    channelName: 'Habibih JPM ID',    // Nama tampil di header status
}
