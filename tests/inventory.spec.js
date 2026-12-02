import { test, expect } from './fixtures.js';

test.describe('Keranjang & pengurutan', () => {
  test('hapus produk dari keranjang', async ({ loggedIn, inventoryPage }) => {
    // tambah dua produk
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    // hapus satu -> badge menjadi 1
    await inventoryPage.removeFromCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    // hapus produk terakhir -> badge tidak tampil
    await inventoryPage.removeFromCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('urutkan nama dari Z ke A', async ({ loggedIn, inventoryPage }) => {
    await inventoryPage.sortBy('za');
    const nama = await inventoryPage.itemNames.allTextContents();
    const urut = [...nama].sort().reverse();
    expect(nama).toEqual(urut);
  });

  test('urutkan harga dari tertinggi ke terendah', async ({ loggedIn, inventoryPage }) => {
    await inventoryPage.sortBy('hilo');
    const teks = await inventoryPage.itemPrices.allTextContents();
    const harga = teks.map((t) => parseFloat(t.replace('$', '')));
    const urut = [...harga].sort((a, b) => b - a);
    expect(harga).toEqual(urut);
  });
});