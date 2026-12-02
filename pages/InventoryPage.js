// Page Object: halaman daftar produk

// "Sauce Labs Backpack" -> "sauce-labs-backpack"
const toSlug = (productName) => productName.replace(/\s+/g, '-').toLowerCase();

export class InventoryPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.title = page.getByTestId('title');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.sortSelect = page.getByTestId('product-sort-container');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
  }

  // "Sauce Labs Backpack" -> "add-to-cart-sauce-labs-backpack"
  async addToCart(productName) {
    await this.page.getByTestId(`add-to-cart-${toSlug(productName)}`).click();
  }

  // "Sauce Labs Backpack" -> "remove-sauce-labs-backpack"
  async removeFromCart(productName) {
    await this.page.getByTestId(`remove-${toSlug(productName)}`).click();
  }

  async sortBy(value) {
    await this.sortSelect.selectOption(value); // az | za | lohi | hilo
  }

  async openCart() {
    await this.cartLink.click();
  }
}