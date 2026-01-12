import { chromium } from 'playwright';
import fs from 'fs/promises';

async function scrapeCatalog() {
  console.log('Starting catalog scrape...');

  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
  });
  const page = await context.newPage();

  const allProducts = [];
  const batchSize = 36;
  const totalProducts = 724; // Known from the website
  let start = 0;

  console.log(`Will scrape ${totalProducts} products in batches of ${batchSize}`);

  while (start < totalProducts) {
    const url = `https://www.johnnyseeds.com/flowers/?prefn1=prod_feature_use&prefv1=19&start=${start}&sz=${batchSize}`;
    console.log(`Fetching products ${start + 1}-${Math.min(start + batchSize, totalProducts)}...`);

    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await page.waitForSelector('.product-grid', { timeout: 10000 });
      await page.waitForTimeout(2000); // Let products render

      // Extract product data from this page
      const products = await page.evaluate(() => {
        const tiles = document.querySelectorAll('.product');
        return Array.from(tiles).map(tile => {
          // Find the main product link
          const link = tile.querySelector('a.link') || tile.querySelector('a[href*="flower"]');
          const img = tile.querySelector('img.tile-image') || tile.querySelector('img');
          const name = tile.querySelector('.product-name') || tile.querySelector('.name');

          const url = link?.href || '';
          // Extract product ID from URL (e.g., "seed-4984.html" → "4984")
          const pidMatch = url.match(/seed-(\d+)\.html$/) || url.match(/(\d+)\.html$/);

          return {
            id: pidMatch ? pidMatch[1] : '',
            name: name?.textContent?.trim() || '',
            description: '',
            url: url,
            imageUrl: img?.src || img?.getAttribute('data-src') || ''
          };
        });
      });

      // Filter out empty products and add to collection
      const validProducts = products.filter(p => p.id && p.name && p.url);
      allProducts.push(...validProducts);
      console.log(`  Found ${validProducts.length} products in this batch (${allProducts.length} total)`);

    } catch (error) {
      console.error(`Error fetching batch at start=${start}:`, error.message);
    }

    start += batchSize;
    await page.waitForTimeout(500); // Rate limiting
  }

  await browser.close();

  // Save to file
  await fs.mkdir('data', { recursive: true });
  await fs.writeFile(
    'data/catalog.json',
    JSON.stringify({
      products: allProducts,
      scrapedAt: new Date().toISOString(),
      totalCount: allProducts.length
    }, null, 2)
  );

  console.log(`\n✓ Scraped ${allProducts.length} products total`);
  console.log('Catalog saved to data/catalog.json');

  return allProducts;
}

scrapeCatalog().catch(console.error);
