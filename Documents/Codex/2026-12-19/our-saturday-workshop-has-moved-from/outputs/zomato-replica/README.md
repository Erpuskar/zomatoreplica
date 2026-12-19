# Zomato-inspired food discovery

A first-year web development project built with HTML, CSS and vanilla JavaScript. It runs locally without installing packages or creating an account.

## Run it

1. Extract the ZIP.
2. Open the `zomato-replica` folder.
3. Double-click `index.html` to open it in your browser.

Alternatively, from the project folder run `python3 -m http.server 8000` and open http://localhost:8000.

## What you can do

- Choose a city and search by restaurant or cuisine.
- Select a popular cuisine, filter by rating or vegetarian options, and sort results.
- Save restaurants and revisit them from the Saved tab.
- Open a sample menu, add items to the basket, change quantities and place a demo order.
- Use the site on desktop or mobile.

Saved restaurants and basket items are stored in your browser when local storage is available. All restaurants, prices and orders are sample data. There is no backend, payment processing or real ordering.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure, search form and dialog |
| `style.css` | Colors, layouts and mobile styles |
| `script.js` | Sample data, search, filters, saved items and basket |
| `assets/` | Local food photographs |

## Study and customize

Start with the `restaurants` array in `script.js`. Change a name, rating or price and refresh the page. Each restaurant has a city, cuisine, image name and vegetarian options flag. The `menuNames` object contains sample menu items grouped by image name.

In `style.css`, change the variables under `:root` to customize the colors. The media queries near the bottom control the mobile layout. The HTML file contains the main page structure.

## Credits

Food photographs are from Unsplash. Image source links are listed in [PHOTO_CREDITS.md](PHOTO_CREDITS.md). Zomato is a trademark of its owner. This is an independent educational demo.
