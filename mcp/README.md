# MCP Chizuru Quiz Adat

Dua server MCP lokal, supaya Claude atau aplikasi AI lain bisa bekerja dengan proyek ini. Tanpa dependensi npm, cukup Node 18 ke atas.

| Server | Untuk | Yang bisa dilakukan |
|---|---|---|
| `chizuru-quiz-adat` (`mcp/user.mjs`) | siapa saja | membaca daftar kostum, daerah, soal beserta jawabannya, dan aturan |
| `chizuru-quiz-adat-admin` (`mcp/admin.mjs`) | pengelola | mengubah data kostum, memeriksa quiz, menjalankan lint dan scan |

## Menyambungkan

**Claude Code.** Buka folder ini, lalu jalankan `claude`. Kedua server sudah tertulis di `.mcp.json` dan masing-masing meminta persetujuanmu sekali. Setujui `chizuru-quiz-adat` saja kalau cukup membaca.

**Claude Desktop.** Buka Settings, Developer, Edit Config, lalu tambahkan (sesuaikan alamat foldernya):

```json
{
  "mcpServers": {
    "chizuru-quiz-adat": { "command": "node", "args": ["C:/proyek/chizuru-quiz-adat/mcp/user.mjs"] },
    "chizuru-quiz-adat-admin": { "command": "node", "args": ["C:/proyek/chizuru-quiz-adat/mcp/admin.mjs"] }
  }
}
```

## Modul dan tool

| Modul | Isi | `chizuru-quiz-adat` | Tambahan di `chizuru-quiz-adat-admin` |
|---|---|---|---|
| Quiz | Halaman quiz dan data 100 kostum. | `list_costumes`, `list_regions`, `get_question`, `get_rules` | `set_costume`, `check_quiz` |
| Gambar | Gambar kostum dan promo. | - | - |
| Kode dan CI | Tes, skrip pemeriksa, dan setelan. | tidak ada | - |
| Dokumen internal | Harness, aturan agen, dan laporan arsitektur. | tidak ada | - |
| Semua modul | File di dalamnya | `list_files`, `read_file`, `search_files` | `replace_text`, `write_file`, `delete_file`, `pending_changes`, `run_script` |

Contoh permintaan: "Kostum nomor 15 dari mana?" atau "Periksa quiz, ada daerah yang ditulis dua cara?"

## Batasnya

- Perubahan hanya masuk ke file di komputermu. Tidak ada yang di-commit atau diterbitkan. Lihat dulu lewat `pending_changes`, lalu commit sendiri.
- File yang boleh diubah tertulis di `edit` pada `mcp/modules.mjs`. `.env`, kunci, `.git`, dan `node_modules` tidak pernah dibuka.
- Kemajuan, skor, dan pengaturan pemain tersimpan di peramban mereka sendiri, jadi server ini tidak bisa membaca atau mengubahnya.
- Server ini berjalan di komputermu dengan hak aksesmu sendiri. Pemisahan user dan admin menentukan tool mana yang dilihat AI, bukan pengaman terhadap orang yang sudah memegang folder ini.

## Menambah tool

Tulis di `ops` pada `mcp/modules.mjs`. `kit.mjs` sama di semua proyek, jadi tidak perlu diubah.
Di `scripts/lint.mjs`, `mcp/kit.mjs` dikecualikan dari batas 300 baris karena file itu salinan yang sama di semua proyek.
