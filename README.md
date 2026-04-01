# Aurex Neutral Website Version

This is a neutral premium beverage storefront concept for Aurex.

## Included
- Black and gold luxury UI
- Smooth reveal animations
- Hero section
- Product cards
- Add to cart
- Cart drawer
- WhatsApp cart checkout
- Gallery placeholders
- Brand logo slot

## Files
- `index.html`
- `styles.css`
- `script.js`
- `assets/` placeholder images

## Edit first
### 1. Change WhatsApp number
In `script.js` replace:
```js
const WHATSAPP_NUMBER = "2348000000000";
```

### 2. Replace logo
In `index.html`, replace the circular “A” brand mark with your real logo.

### 3. Replace product images
Swap the SVG placeholders in `assets/` with your own images, then update the file names in `index.html`.

### 4. Update product names and prices
Each product card uses:
```html
data-name="..."
data-price="..."
```

## Run
Open in VS Code and launch `index.html` in your browser or with Live Server.
