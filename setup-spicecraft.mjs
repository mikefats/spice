import fs from 'node:fs';
import path from 'node:path';

/**
 * Run this script inside an empty folder with:
 *   node setup-spicecraft.mjs
 *
 * It will automatically generate the complete SpiceCraft folder structure
 * (`netlify/functions/`, `src/`, `package.json`, `netlify.toml`, `vite.config.js`,
 * `index.html`, `src/main.jsx`, `src/index.css`, and `netlify/functions/rack.mjs`).
 * Afterward, copy your `SpiceCraftApp.jsx` into `src/SpiceCraftApp.jsx` and run `npm install`.
 */

const files = {
  'package.json': JSON.stringify(
    {
      name: 'spicecraft-web-app',
      private: true,
      version: '1.0.0',
      type: 'module',
      scripts: {
        dev: 'vite',
        build: 'vite build',
        preview: 'vite preview'
      },
      dependencies: {
        '@netlify/blobs': '^8.1.0',
        'lucide-react': '^0.468.0',
        react: '^18.3.1',
        'react-dom': '^18.3.1'
      },
      devDependencies: {
        '@tailwindcss/vite': '^4.0.0',
        '@vitejs/plugin-react': '^4.3.4',
        'netlify-cli': '^17.38.1',
        tailwindcss: '^4.0.0',
        vite: '^6.0.3'
      }
    },
    null,
    2
  ),

  'netlify.toml': `[build]
  command = "npm run build"
  publish = "dist"
  functions = "netlify/functions"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
`,

  'vite.config.js': `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()]
});
`,

  'index.html': `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SpiceCraft • The Culinary Compendium</title>
  </head>
  <body class="bg-[#F9F8F4] text-[#082447] antialiased">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`,

  'src/index.css': `@import "tailwindcss";
`,

  'src/main.jsx': `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './SpiceCraftApp.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
`,

  'netlify/functions/rack.mjs': `import { getStore } from '@netlify/blobs';

export default async (req) => {
  try {
    const url = new URL(req.url);
    const code = (url.searchParams.get('code') || '').trim().toUpperCase();

    if (!/^[A-Z0-9]{5}$/.test(code)) {
      return new Response(
        JSON.stringify({ error: 'Invalid 5-character rack code.' }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    const store = getStore('spice-racks');

    if (req.method === 'GET') {
      const record = await store.get(code, { type: 'json' });
      if (!record) {
        return new Response(JSON.stringify({ error: 'Rack not found' }), {
          status: 404,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      return Response.json(record);
    }

    if (req.method === 'POST') {
      const body = await req.json();
      await store.setJSON(code, {
        ...body,
        rackCode: code,
        updatedAt: Date.now()
      });
      return Response.json({ ok: true, rackCode: code });
    }

    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: 'Server error handling spice rack', details: err.message }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
};
`
};

for (const [relPath, content] of Object.entries(files)) {
  const fullPath = path.join(process.cwd(), relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf8');
  console.log(`Created ${relPath}`);
}

console.log('\\nDone! Next steps:');
console.log('1. Save your SpiceCraftApp.jsx file into src/SpiceCraftApp.jsx');
console.log('2. Run: npm install');
console.log('3. Test locally with: npx netlify dev (or push straight to GitHub for Netlify)');