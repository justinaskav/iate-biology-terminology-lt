# IATE Biology Terminology - LT/EN Translation App

A simple and intuitive web application for students and lecturers to search for biology terminology translations between Lithuanian (LT) and English (EN) using the EU's IATE (InterActive Terminology for Europe) database.

## Features

- 🔄 **Bidirectional Translation**: Switch between LT→EN and EN→LT
- 🧬 **Biology Focus**: Pre-configured to search biology/life sciences domain
- 📚 **Multiple Results**: Displays all matching translations with context
- 💡 **Rich Information**: Shows definitions, reliability scores, and additional notes
- 🎨 **Modern UI**: Built with ShadcnVue components and Tailwind CSS
- 📱 **Responsive**: Works on desktop and mobile devices
- 🚀 **Static Deployment**: Can be hosted on GitHub Pages, Netlify, Vercel, etc.

## Tech Stack

- **Vue 3** - Progressive JavaScript framework
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **ShadcnVue** - Beautiful, accessible UI components
- **Tailwind CSS v4** - Utility-first CSS framework
- **Axios** - HTTP client for API calls

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/iate2-biology-terminology-lt.git
   cd iate2-biology-terminology-lt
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

**Important**: The app currently searches all domains. Domain codes in IATE are UUID-based identifiers (not simple numbers), and domain filtering via the API may not be supported in the current implementation.

To find and add specific domain codes:

1. Open `src/config/domains.ts`
2. Search for terms in your domain on https://iate.europa.eu/
3. Use browser DevTools to inspect the API response and find domain codes
4. Add discovered UUID codes to `ACTIVE_DOMAINS`:
   ```typescript
   // Example with discovered domain codes
   export const ACTIVE_DOMAINS: string[] = ['6E3B66B0686D4609AC5A98EA972B6CC9'];
   ```

Currently configured: `ACTIVE_DOMAINS = []` (searches all domains)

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

**Authentication**:

For production use or higher traffic volumes:
1. Contact IATE for API credentials: iate@cdt.europa.eu
2. Store your access token in localStorage:
   ```javascript
   localStorage.setItem('iate_access_token', 'YOUR_TOKEN');
   ```
3. The app will automatically include it in the `Authorization: Bearer TOKEN` header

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
5. Access your app at: `https://YOUR_USERNAME.github.io/iate2-biology-terminology-lt/`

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
│   ├── LanguageToggle.vue     # LT/EN language switcher
│   ├── SearchInput.vue        # Search input field
│   ├── ResultCard.vue         # Single result display
│   └── ResultsList.vue        # Results list with loading/error states
├── config/
│   └── domains.ts             # Domain filter configuration
├── services/
│   └── iateApi.ts             # IATE API service
├── lib/
│   └── utils.ts               # Utility functions
├── App.vue                    # Main application component
└── main.ts                    # Application entry point
```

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

## Acknowledgments

- Data provided by [IATE (InterActive Terminology for Europe)](https://iate.europa.eu/)
- EU's multilingual terminology database
- UI components from [ShadcnVue](https://www.shadcn-vue.com/)

## Support

For issues or questions:
- Open an issue on GitHub
- For IATE API questions: contact iate@cdt.europa.eu
