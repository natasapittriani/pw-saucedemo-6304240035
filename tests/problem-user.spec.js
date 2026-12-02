import { test, expect, PASSWORD } from './fixtures.js';

// Data-driven: skenario yang sama dijalankan untuk dua user
const users = ['standard_user', 'problem_user'];

for (const user of users) {
  test(`alur belanja lengkap: ${user}`, async ({
    loginPage, inventoryPage, cartPage, checkoutPage, page,
  }) => {
    // problem_user sengaja berisi bug di aplikasi, jadi test ini DIHARAPKAN gagal.
    // Bug: [tulis ringkasan temuan Anda di sini, misalnya pengurutan harga tidak bekerja]
    test.fail(user === 'problem_user', 'problem_user sengaja berisi bug (lihat laporan bug)');

    // 1. Login (lewat loginPage, bukan fixture loggedIn, karena user berganti-ganti)
    await loginPage.goto();
    await loginPage.login(user, PASSWORD);
    await expect(page).toHaveURL(/inventory\.html/);

    // 2. Urutkan harga dari termurah
    await inventoryPage.sortBy('lohi');
    const teks = await inventoryPage.itemPrices.allTextContents();
    const harga = teks.map((t) => parseFloat(t.replace('$', '')));
    const urut = [...harga].sort((a, b) => a - b);
    expect.soft(harga, 'harga harus terurut naik').toEqual(urut);

    // 3. Tambah produk, lalu buka keranjang
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await expect.soft(inventoryPage.cartBadge, 'badge keranjang harus 1').toHaveText('1');
    await inventoryPage.openCart();

    // 4. Checkout: isi form sampai halaman Overview
    await cartPage.checkout();
    await checkoutPage.fillInformation({
      firstName: 'Budi', lastName: 'Santoso', postalCode: '28711',
    });
    await expect.soft(checkoutPage.error, 'tidak boleh ada pesan error di form').toBeHidden();
    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(inventoryPage.title).toHaveText('Checkout: Overview');
  });
}