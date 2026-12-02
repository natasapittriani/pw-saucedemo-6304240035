# Otomasi Pengujian Swag Labs dengan Playwright

![Playwright Tests](https://github.com/natasapittriani/pw-saucedemo-6304240035/actions/workflows/playwright.yml/badge.svg)

Proyek praktikum **Pengujian dan Pemeliharaan Perangkat Lunak** (D4 Rekayasa Perangkat Lunak). Berisi test end-to-end (E2E) untuk aplikasi demo [Swag Labs](https://www.saucedemo.com) memakai [Playwright](https://playwright.dev), yang dijalankan otomatis di GitHub Actions pada Chromium, Firefox, dan WebKit.

## Fitur pengujian

- Login (berhasil dan gagal, dengan pendekatan *data-driven*)
- Keranjang belanja (tambah dan hapus produk)
- Pengurutan produk (nama dan harga)
- Checkout dari awal sampai selesai
- Pencarian bug dengan `problem_user`

## Prasyarat

- [Node.js](https://nodejs.org) versi LTS
- Git

## Cara menjalankan test di lokal

1. Unduh repository dan masuk ke foldernya:

   ```bash
   git clone https://github.com/natasapittriani/pw-saucedemo-6304240035.git
   cd pw-saucedemo-6304240035
   ```

2. Pasang dependensi dan browser Playwright:

   ```bash
   npm ci
   npx playwright install
   ```

3. Jalankan semua test:

   ```bash
   npx playwright test
   ```

Perintah lain yang berguna:

| Perintah | Fungsi |
|---|---|
| `npx playwright test --headed` | Menjalankan dengan browser terlihat |
| `npx playwright test --ui` | Membuka UI mode untuk menelusuri tiap langkah |
| `npx playwright test --project=firefox` | Menjalankan hanya di satu browser (`chromium`, `firefox`, `webkit`) |
| `npx playwright test tests/login.spec.js` | Menjalankan satu file test |
| `npx playwright show-report` | Membuka HTML report hasil run terakhir |

Password akun uji dibaca dari variabel lingkungan `SAUCE_PASSWORD`. Jika tidak diatur, dipakai nilai bawaan `secret_sauce` (password publik saucedemo). Untuk mengaturnya secara manual:

```bash
# PowerShell
$env:SAUCE_PASSWORD = "secret_sauce"

# macOS / Linux
export SAUCE_PASSWORD=secret_sauce
```

## Struktur folder

```
pw-saucedemo-6304240035/
├── .github/workflows/
│   └── playwright.yml        # Workflow CI (matrix tiga browser)
├── pages/                    # Page Object Model
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── tests/
│   ├── fixtures.js           # Custom fixture (page object + loggedIn)
│   ├── 01-login-pertama.spec.js
│   ├── login.spec.js         # Login data-driven
│   ├── checkout.spec.js      # Belanja dan checkout
│   ├── inventory.spec.js     # Hapus produk dan pengurutan
│   └── problem-user.spec.js  # Pencarian bug dengan problem_user
├── playwright.config.js      # Konfigurasi Playwright
├── package.json
└── README.md
```

## Continuous Integration

Workflow di `.github/workflows/playwright.yml` berjalan otomatis pada setiap **push ke `main`** dan setiap **pull request**. Satu job dijalankan untuk masing-masing browser (Chromium, Firefox, WebKit) memakai `strategy.matrix`. Password diambil dari GitHub Secret `SAUCE_PASSWORD`, dan HTML report disimpan sebagai artefak (`playwright-report-<browser>`) yang bisa diunduh dari halaman run, termasuk saat test gagal.

## Catatan

Test `problem_user` sengaja ditandai `test.fail()`, karena user tersebut memang berisi bug bawaan aplikasi. Test itu dianggap lulus selama bug masih ada, dan akan melaporkan kegagalan jika suatu hari bug tersebut diperbaiki.