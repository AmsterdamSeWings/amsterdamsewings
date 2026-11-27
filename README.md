# AmsterdamSeWings

An English-language portfolio for handmade sewing, crochet, accessories, and gifts. It uses HTML, CSS, and JavaScript and requires no build step or backend.

## Preview on your computer

1. Unzip the project and open a terminal in the folder containing `index.html`.
2. With Python 3 installed, run `python3 -m http.server 8000`. On Windows, use `py -m http.server 8000`.
3. Visit <http://localhost:8000>. Press Ctrl+C in the terminal when finished.

## Add photographs and projects

1. Crop or select approved photos that do not show your face or private details. Use descriptive filenames, such as `corset-front.webp`. Put the images in `assets/photos/`.
2. Open `assets/content.js` and find the project. Replace its empty `photos: []` with entries like these, using accurate descriptions of your own photos:

   ```js
   photos: [
     { src: "assets/photos/corset-front.webp", alt: "Front of the cream and blue corset top with dark-blue lacing" },
     { src: "assets/photos/corset-detail.webp", alt: "Close-up of the ribbon lacing and blue motifs" },
   ],
   ```

   The first photo becomes the gallery thumbnail. All photos appear in the project detail view.

3. To add a project, copy an existing entry in `projects`. Give it a unique `id`, choose a category key from `categories`, and set the title and description. Add `materials` and `notes` where known. Future categories can be added to `categories`.

## Update the logo, text, and links

- Save the supplied logo in `assets/`, then set `logo: "assets/logo.png"` in `assets/content.js`. For a favicon, save a small version of the same logo there and set the `favicon` path in the same file.
- Edit the hero, about section, and other headings in `index.html`. Update project and pattern text in `assets/content.js`.
- Set a dedicated email address in the `email` field to enable email inquiries. For Instagram changes, update the URL in both `assets/content.js` and the fallback links in `index.html`.
- After sewing and verifying a pattern, place its final PDF in `assets/patterns/` and set the pattern’s `pdf` field to that relative path. Until then, keep it empty. Add more patterns by copying the first entry and pointing `projectId` to its portfolio project.

## Publish through GitHub Pages

1. Create a public GitHub repository and upload the contents of this folder to its `main` branch, including the hidden `.github` folder. Public repositories support GitHub Pages on GitHub Free.
2. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. Open **Actions**, choose **Deploy to GitHub Pages**, then choose **Run workflow** if a deployment has not already started. Later pushes to `main` deploy automatically.
4. Check **Settings → Pages** for the published address.

## Connect AmsterdamSeWings.com

1. Verify domain ownership in your GitHub account’s Pages settings using the TXT record GitHub provides.
2. In the repository’s **Settings → Pages**, enter `amsterdamsewings.com` as the custom domain.
3. At your DNS provider, set up the apex records using GitHub’s current [custom domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). If you want `www` as well, add the CNAME GitHub documents, pointing to your GitHub Pages host.
4. After DNS verification and certificate provisioning, enable **Enforce HTTPS** in **Settings → Pages**.

The canonical and social preview URLs already use the planned custom domain. If you publish under a different permanent address, update those URLs in `index.html`. The woodland hero and social preview use a generated decorative scene.

## Set up the shop

Create and test a listing with your checkout provider before adding it to `assets/shop.js`. Use `kind: "digital"` for a pattern or `kind: "physical"` for a handmade item. Each listing needs a `title`, a formatted `price`, and an HTTPS `checkoutUrl`. You can also set `description`, `delivery`, and `photo` (with `src` and `alt`). Keep prices and delivery details consistent with checkout.

Upload paid pattern files to your checkout provider so it can deliver them after payment. The files in this repository and on GitHub Pages are public. Set stock quantities and shipping rules with your checkout provider before activating physical listings.
