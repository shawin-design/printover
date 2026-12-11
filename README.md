# PrintOver website

React + Vite + React Router. 76 products, 13 categories, a page for every product, and ordering on WhatsApp.

## Run it on your computer
```bash
npm install
npm run dev        # opens http://localhost:5173
```

## Put it on the internet (Netlify)
1. Push this folder to a new GitHub repository.
2. On netlify.com choose **Add new site → Import an existing project**, pick the repository.
3. Netlify reads `netlify.toml`, so the build command (`npm run build`) and folder (`dist`) are already set. Click **Deploy**.
4. Set your real address so the sitemap is correct: **Site configuration → Environment variables → add `SITE_URL`** = `https://printover.co.ke` (use the real domain), then redeploy.
5. Custom domain: **Domain management → Add a domain**, and follow Netlify's DNS steps at the registrar.

## Where to change things
| What | File |
|---|---|
| Prices, options, quantities, product photos | `src/data/products.js` |
| Categories, menu names, descriptions | `src/data/categories.js` |
| Phone, WhatsApp number, business name | `src/lib.js` (WA, BIZ) and the text in `src/pages/Home.jsx`, `src/components/Header.jsx`, `src/components/Footer.jsx` |
| Colours and fonts | top of `src/styles.css` (`:root` variables) |
| Logo | `public/logo.png` (replace with Irene's original, same file name) |
| Product photos | `public/images/products/` (file names are listed in `products.js`) |

### Change a price
In `src/data/products.js` each product has `"base"` (starting price in KES) and options with `"add"` (extra KES per item). The "From KES" price shown on cards is the base plus the cheapest option.

### Add a photo
Put `roll-up-banners-2.jpg` in `public/images/products/` and add `"/images/products/roll-up-banners-2.jpg"` to that product's `"images"` list. The slider and gallery appear automatically.

### Add a product
Copy an existing product block in `products.js`, change `slug`, `name`, `cat` (number of the category), `base`, `groups` and `images`. The page, menu, search and sitemap pick it up on the next build.

## Notes
- Pages are drawn in the browser. Google can read them, but if search ranking matters later, a pre-rendering step can be added.
- `npm run build` also writes `public/sitemap.xml` and `robots.txt`.
- Some photos still show other brands or watermarks. Replace them in `public/images/products/` before going public.
