import { chromium } from 'playwright';
import fs from 'fs/promises';
import { load } from 'cheerio';

async function scrapeDetails() {
  console.log('Starting detail scrape...');

  // Read catalog
  const catalogData = JSON.parse(await fs.readFile('data/catalog.json', 'utf-8'));
  const products = catalogData.products;
  console.log(`Found ${products.length} products to scrape details for`);

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  const enrichedProducts = [];
  let successCount = 0;
  let errorCount = 0;

  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    console.log(`[${i + 1}/${products.length}] Scraping: ${product.name}`);

    try {
      await page.goto(product.url, { timeout: 30000, waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(1000);

      const html = await page.content();
      const $ = load(html);

      // Extract days to maturity
      let daysToMaturity = { min: 60, max: 90 }; // Default
      const maturityText = $('.product-attributes dt:contains("Days To Maturity")').next('dd').text() ||
        $('.attribute:contains("Days")').text() ||
        $('*:contains("Days To Maturity")').text();

      const maturityMatch = maturityText.match(/(\d+)\s*-\s*(\d+)/) || maturityText.match(/(\d+)/);
      if (maturityMatch) {
        daysToMaturity = {
          min: parseInt(maturityMatch[1]),
          max: maturityMatch[2] ? parseInt(maturityMatch[2]) : parseInt(maturityMatch[1])
        };
      }

      // Extract full text for parsing
      const bodyText = $('body').text();

      // Extract germination info
      const germinationDaysMatch = bodyText.match(/(\d+\s*-\s*\d+\s+days?)/i) || bodyText.match(/(\d+\s+days? to germinate)/i);
      const germinationTempMatch = bodyText.match(/(\d+[-–]\d+°[CF])/i);

      // Extract sowing depth
      const depthMatch = bodyText.match(/(¼|1\/4|½|1\/2|1)\s*(inch|")/i);

      // Extract spacing
      const spacingMatch = bodyText.match(/(\d+[-–]\d+\s*(?:inch|"))/i) ||
        bodyText.match(/(\d+\s*(?:inch|"))/i);

      // Determine if direct seed
      const directSeed = /direct\s+seed/i.test(bodyText) || /sow\s+outdoors/i.test(bodyText);

      // Determine hardiness
      let hardiness = 'Annual';
      if (/perennial/i.test(bodyText)) hardiness = 'Perennial';
      else if (/biennial/i.test(bodyText)) hardiness = 'Biennial';

      // Determine light requirement
      let lightRequirement = 'Full Sun';
      if (/partial\s+shade/i.test(bodyText) || /part\s+shade/i.test(bodyText)) {
        lightRequirement = 'Partial Shade';
      } else if (/\bshade\b/i.test(bodyText) && !/full\s+sun/i.test(bodyText)) {
        lightRequirement = 'Shade';
      }

      // Extract transplant weeks (weeks before last frost)
      const transplantWeeksMatch = bodyText.match(/(\d+)[-–](\d+)\s+weeks?\s+before.*frost/i) ||
        bodyText.match(/(\d+)\s+weeks?\s+before.*frost/i);
      const transplantWeeks = transplantWeeksMatch ? parseInt(transplantWeeksMatch[1]) : 4;

      enrichedProducts.push({
        ...product,
        growingInfo: {
          daysToMaturity,
          germination: {
            days: germinationDaysMatch ? germinationDaysMatch[1] : '3-5 days',
            temperature: germinationTempMatch ? germinationTempMatch[1] : 'Unknown'
          },
          sowing: {
            depth: depthMatch ? depthMatch[0] : '¼ inch',
            transplantWeeks,
            directSeed
          },
          spacing: spacingMatch ? spacingMatch[0] : '9-12 inches',
          hardiness,
          lightRequirement
        }
      });

      successCount++;

    } catch (error) {
      console.error(`  Error scraping ${product.name}:`, error.message);
      // Keep original product without growing info
      enrichedProducts.push({
        ...product,
        growingInfo: {
          daysToMaturity: { min: 60, max: 90 },
          germination: { days: 'Unknown', temperature: 'Unknown' },
          sowing: { depth: '¼ inch', transplantWeeks: 4, directSeed: true },
          spacing: '9-12 inches',
          hardiness: 'Annual',
          lightRequirement: 'Full Sun'
        }
      });
      errorCount++;
    }

    // Rate limiting
    await page.waitForTimeout(500);

    // Save progress every 50 products
    if ((i + 1) % 50 === 0) {
      await fs.mkdir('public/data', { recursive: true });
      await fs.writeFile(
        'public/data/flowers-data.json',
        JSON.stringify({
          flowers: enrichedProducts,
          metadata: {
            scrapedAt: new Date().toISOString(),
            totalProducts: enrichedProducts.length,
            version: '1.0.0'
          }
        }, null, 2)
      );
      console.log(`  ✓ Progress saved: ${enrichedProducts.length} products`);
    }
  }

  await browser.close();

  // Final save
  await fs.mkdir('public/data', { recursive: true });
  await fs.writeFile(
    'public/data/flowers-data.json',
    JSON.stringify({
      flowers: enrichedProducts,
      metadata: {
        scrapedAt: new Date().toISOString(),
        totalProducts: enrichedProducts.length,
        successCount,
        errorCount,
        version: '1.0.0'
      }
    }, null, 2)
  );

  console.log(`\n✓ Complete! Scraped ${enrichedProducts.length} products with details`);
  console.log(`  Success: ${successCount}`);
  console.log(`  Errors: ${errorCount}`);
  console.log('  Data saved to public/data/flowers-data.json');
}

scrapeDetails().catch(console.error);
