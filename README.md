# Jenn's Garden Planner

A cozy, pastel-themed web app for planning your cut flower garden with personalized planting dates based on your USDA hardiness zone.

## Features

- 🌸 **612 Cut Flowers** from Johnny's Selected Seeds catalog
- 🗺️ **Zone-Based Planning** for all USDA hardiness zones (1a-13b)
- 📅 **Personalized Timeline** showing when to:
  - Start seeds indoors
  - Transplant outdoors
  - Direct seed
  - Expect harvest
- 🎨 **Cozy Design** with soft pastel colors (sage, blush, cream)
- 🔍 **Searchable Catalog** to easily find your favorite flowers
- 📱 **Responsive** design for desktop and mobile

## Tech Stack

- **Frontend**: Svelte 5 with TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS with custom pastel theme
- **Data**: Scraped from Johnny's Seeds using Playwright

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Data Collection

The flower data was collected using web scraping scripts:

```bash
# Scrape catalog (all product listings)
node scripts/scrape-catalog.js

# Scrape details (growing information for each flower)
node scripts/scrape-details.js
```

## Deployment

This app is deployed on [Netlify](https://www.netlify.com/).

## License

Data sourced from [Johnny's Selected Seeds](https://www.johnnyseeds.com).
