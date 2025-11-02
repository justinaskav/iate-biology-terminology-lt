# IATE Biology Terminology - LT/EN Translation App

A simple and intuitive web application for students and lecturers to search for biology terminology translations between Lithuanian (LT) and English (EN) using the EU's IATE (InterActive Terminology for Europe) database.

**Created by**: Justinas Kavoliūnas
**Purpose**: Simplified terminology dictionary for the Life Sciences Center community (Gyvybės mokslų centro bendruomenei supaprastinta žodyno versija)

## Features

- 🔄 **Bidirectional Translation**: Switch between LT→EN and EN→LT
- 🧬 **Biology Focus**: Pre-configured to search biology/life sciences domain
- 🌐 **Bilingual UI**: Full Lithuanian and English interface with language switcher
- 💡 **Suggested Searches**: Clickable biology term suggestions that change based on search direction
- 📚 **Multiple Results**: Displays all matching translations with context
- ✨ **Smart Empty States**: Different messages for initial state vs. no results found
- 🎨 **Modern UI**: Built with ShadcnVue components, Tailwind CSS v4, and burgundy accent color
- 📱 **Responsive**: Works on desktop and mobile devices
- 🚀 **Static Deployment**: Can be hosted on GitHub Pages, Netlify, Vercel, etc.

## Tech Stack

- **Vue 3** - Progressive JavaScript framework with Composition API
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **ShadcnVue** - Beautiful, accessible UI components
- **Tailwind CSS v4** - Utility-first CSS framework with custom burgundy accent color (RGB: 123, 0, 63)
- **vue-i18n v11** - Internationalization with Lithuanian and English support
- **Axios** - HTTP client for API calls

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/iate-biology-terminology-lt.git
   cd iate-biology-terminology-lt
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

This creates optimized static files in the `dist` directory.

## Configuration

### Domain Filters

The app is pre-configured with biology and life sciences domain filters. Domain codes in IATE are UUID-based identifiers discovered from the `/domains/_tree` API endpoint.

**Currently Active Domains**:
- **Life Sciences** (Eurovoc 3941): `F3D8E3989EA34CE7A5142DF32EE39E8A`
- **Biology** (Eurovoc 4921): `4EF2832B46284E4398B3256555164FC4`

These domains are configured in `src/config/domains.ts`:
```typescript
export const ACTIVE_DOMAINS: string[] = [
  'F3D8E3989EA34CE7A5142DF32EE39E8A', // Life Sciences
  '4EF2832B46284E4398B3256555164FC4', // Biology
];
```

To add or modify domain filters:
1. Open `src/config/domains.ts`
2. Add domain codes to `BIOLOGY_DOMAINS` array
3. Update `ACTIVE_DOMAINS` with the codes you want to enable

See `src/config/domains.ts` for more information on domain configuration.

### IATE API Configuration

The IATE API service is located in `src/services/iateApi.ts`.

**API Details**:
- **Endpoint**: `https://iate.europa.eu/em-api/entries/_search` (POST request)
- **Authentication**: Bearer token (optional for low request volumes)
- **Request Format**: JSON body with source, targets, query, and optional filters
- **Official Documentation**: https://iate.europa.eu/em-api (requires login)

**Request Parameters**:

Query Parameters:
- `expand=true` - Expand the results to include full details
- `limit` - Number of results to retrieve (default: 50)
- `offset` - Number of results to skip for pagination
- `fields_set_name=minimal` - Return minimal fields (faster response)

Request Body:
- `query` (string) - Search term
- `source` (string) - Source language code (e.g., "en", "lt")
- `targets` (array) - Target language codes
- `query_operator` (int) - Search operator (18 = standard search)
- `filter_by_domains` (array, optional) - Filter by domain UUID codes
- `cascade_domains` (boolean, optional) - Enable domain cascading
- `filter_by_entry_primarity` (array, optional) - Filter by quality level
- `filter_by_source_term_reliability` (array, optional) - Filter by source term reliability
- `filter_by_target_term_reliability` (array, optional) - Filter by target term reliability

**Example API Request**:
```bash
curl --location 'https://iate.europa.eu/em-api/entries/_search?expand=true&limit=50&offset=0&fields_set_name=minimal' \
--header 'Accept: application/json' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer YOUR_ACCESS_TOKEN' \
--data '{
  "query": "cell",
  "source": "en",
  "targets": ["lt"],
  "query_operator": 18,
  "filter_by_domains": ["DOMAIN-UUID-HERE"]
}'
```

**Response Codes**:
- `200 OK` - Success
- `400 Bad Request` - Invalid search criteria
- `500 Internal Server Error` - Backend connection problem

## Deployment

### GitHub Pages (Automatic)

1. Push your code to GitHub
2. Go to your repository Settings → Pages
3. Under "Build and deployment", select "GitHub Actions" as the source
4. The app will automatically deploy on every push to the `main` branch
5. Access your app at: `https://YOUR_USERNAME.github.io/iate-biology-terminology-lt/`

**Note**: Update the `base` path in `vite.config.ts` if your repository name is different:
```typescript
base: process.env.NODE_ENV === 'production' ? '/your-repo-name/' : '/',
```

### Netlify

1. Install Netlify CLI: `npm install -g netlify-cli`
2. Build the project: `npm run build`
3. Deploy: `netlify deploy --prod --dir=dist`

Or connect your GitHub repository in the Netlify dashboard for automatic deployments.

### Vercel

1. Install Vercel CLI: `npm install -g vercel`
2. Run: `vercel`
3. Follow the prompts

Or connect your GitHub repository in the Vercel dashboard.

### Cloudflare Pages

1. Push your code to GitHub
2. In Cloudflare Pages dashboard, connect your repository
3. Build settings:
   - Build command: `npm run build`
   - Build output directory: `dist`

## Project Structure

```
src/
├── components/
│   ├── ui/                    # ShadcnVue components
│   ├── LanguageToggle.vue     # Search direction toggle (LT↔EN)
│   ├── LocaleSwitcher.vue     # UI language switcher (top right corner)
│   ├── SearchInput.vue        # Search input field
│   ├── ResultCard.vue         # Single result display
│   └── ResultsList.vue        # Results list with loading/error states
├── config/
│   └── domains.ts             # Domain filter configuration with biology codes
├── services/
│   └── iateApi.ts             # IATE API service
├── i18n/
│   ├── index.ts               # vue-i18n configuration
│   └── locales/
│       ├── en.json            # English translations
│       └── lt.json            # Lithuanian translations
├── lib/
│   └── utils.ts               # Utility functions
├── App.vue                    # Main application component
├── style.css                  # Global styles with burgundy accent theme
└── main.ts                    # Application entry point
```

## Internationalization (i18n)

The application supports Lithuanian and English interfaces using **vue-i18n v11**.

**Features**:
- Language switcher in top right corner (LT/EN toggle)
- User preference saved to localStorage
- All UI text translated: titles, labels, buttons, messages
- Separate search direction toggle for translation (LT→EN or EN→LT)
- **Suggested searches** that adapt to search direction (not UI language)

**Translation Files**:
- `src/i18n/locales/lt.json` - Lithuanian translations
- `src/i18n/locales/en.json` - English translations

**Suggested Searches**:
The app displays helpful search suggestions on the initial screen. These suggestions automatically match the **search direction** (source language), not the UI language:
- **Lithuanian → English**: Shows Lithuanian terms (sėjimas, metilinimas, trūkis)
- **English → Lithuanian**: Shows English terms (plating, methylation, break)

This ensures users see suggestions in the language they'll be typing in.

**Adding New Translations**:
1. Add the key to both `lt.json` and `en.json`
2. Use in templates: `{{ $t('your.key') }}`
3. Use in script: `const { t } = useI18n(); t('your.key')`

**Customizing Suggested Searches**:
Edit the `results.suggestions` array in both translation files:
```json
// lt.json
"results": {
  "suggestions": ["sėjimas", "metilinimas", "trūkis"]
}

// en.json
"results": {
  "suggestions": ["plating", "methylation", "break"]
}
```

**Configuration**: See `src/i18n/index.ts` for i18n setup and locale management.

## User Experience Features

### Smart Empty States

The application provides contextual feedback based on user interaction:

**Initial State (Before Search)**:
- Displays: "Enter a term above to start searching"
- Shows clickable suggested searches matching the search direction
- Suggestions change when you toggle between LT→EN and EN→LT

**After Search with No Results**:
- Displays: "No results found. Try searching for another term."
- Hides suggestions (user already searched)

**Error State**:
- Shows specific error messages for different failure scenarios:
  - Network errors
  - API rate limiting
  - Invalid search criteria
  - Backend errors

### Empty Results Handling

When the IATE API returns no matching terms (HTTP 200 with `size: 0`):
- Gracefully returns empty results array
- Displays user-friendly "no results" message
- Does not throw errors or show technical messages
- Allows user to try different search terms immediately

## Customization

### Theme Colors

The app uses a burgundy accent color (RGB: 123, 0, 63 / #7B003F) applied to primary buttons, focus rings, and interactive elements.

**Color Variables** (in `src/style.css`):
```css
:root {
  --burgundy: oklch(0.38 0.17 355);          /* Main burgundy */
  --burgundy-light: oklch(0.55 0.15 355);    /* Lighter shade */
  --burgundy-lighter: oklch(0.95 0.05 355);  /* Very light tint */
}
```

**To Change the Accent Color**:
1. Convert your RGB color to OKLCH format (use online converters)
2. Update the `--burgundy` variables in `src/style.css`
3. The color will automatically apply to buttons, focus states, and badges

**Elements Using Burgundy**:
- Primary buttons (Search, Language Switcher)
- Focus rings on interactive elements
- Badge outlines for domain display and suggested searches
- Hover states on suggested search badges
- Active states for toggles and switches

## Development

### Adding New UI Components

```bash
npx shadcn-vue@latest add [component-name]
```

### Code Style

The project uses TypeScript with strict mode enabled. Make sure to:
- Define proper types for all components and functions
- Use Composition API with `<script setup>`
- Follow Vue 3 best practices

## Troubleshooting

### CORS Issues

If you encounter CORS errors when calling the IATE API:

1. **Development**: The API might not allow requests from localhost
2. **Production**: Most static hosts support proxy configuration:
   - **Netlify**: Add `_redirects` file
   - **Vercel**: Add `vercel.json` with rewrites
   - **Cloudflare**: Use Workers for proxy

### API Endpoint Issues

If the API calls fail:

1. Verify the correct IATE API endpoint URL
2. Check if authentication is required
3. Inspect network requests in browser DevTools
4. Review API documentation: https://iate.europa.eu/

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Author

**Justinas Kavoliūnas**

This application was created as a simplified terminology dictionary for the Life Sciences Center community (Gyvybės mokslų centro bendruomenei supaprastinta žodyno versija).

## Acknowledgments

- Data provided by [IATE (InterActive Terminology for Europe)](https://iate.europa.eu/)
- EU's multilingual terminology database
- UI components from [ShadcnVue](https://www.shadcn-vue.com/)
- Built with Vue 3, TypeScript, and Tailwind CSS

## Support

For issues or questions:
- Open an issue on GitHub
- For IATE API questions: contact iate@cdt.europa.eu
