# Esthanova Creative — Interactive Refinement

## Files
- `index.html` — homepage and logo entry screen
- `about.html` — about page
- `services.html` — services and client benefits
- `projects.html` — projects, designs, videos and analytics gallery
- `contact.html` — contact and booking
- `styles.css` — responsive visual design and motion
- `script.js` — interactions, animation, sliders and image extension fallback
- `images/esthanova-logo.png` — the supplied Esthanova Creative logo artwork, recoloured for the site

## Uploading to GitHub Pages
1. Extract this ZIP.
2. Copy your existing `images` folder into this website folder. Keep your original image names unchanged.
3. Ensure the image folder includes your original assets, plus `theo.jpg` and `velorae.jpg` for the review portraits.
4. Upload/replace the HTML, CSS and JS files in your repository. Keep your existing image and video assets.
5. Open `index.html` through GitHub Pages. On a fresh browser session, click the logo and the **CLICK TO ENTER** prompt to enter the site.

The script tries common image extensions (`jpg`, `jpeg`, `png`, `webp`) for the supplied base filenames such as `esthanovacreative`, `esthanovacreative1`, `graphic1`–`graphic6`, and `insight1`–`insight4`. Keep the names as they are; do not rename the assets.

## Motion and accessibility
The site includes scroll reveal, pointer depth, an animated review carousel, hover image movement, an animated scroll-progress indicator, and responsive navigation. Reduced-motion preferences are respected.


## Logo and image paths (Dec 8 update)
- `images/esthanova-logo-opening.png` is the exact supplied logo artwork on its original black background and is used on the entry screen.
- `images/esthanova-logo-transparent.png` is the same logo with its black background removed for the header and footer. No extra text wordmark is added.
- Keep your original portfolio assets in the root-level `images/` folder. The page script checks common image extensions (`jpg`, `jpeg`, `png`, `webp`) for your existing base filenames. GitHub Pages paths are case-sensitive, so filenames must match exactly.


## Pricing and footer update
- Added `pricing.html` as a separate page and added Pricing to the navigation on every page.
- The three editable sample starting prices are: The Starter ($120/project), The Partner ($250/month), and The Content Studio ($150/project). Confirm or edit these before publishing.
- Services page includes a link to pricing.
- Rebuilt the footer to follow the supplied video: animated rotating action words, email/contact details, social icon buttons, page links and the existing logo artwork only. Colours are adapted to the warm orange/coral/pink palette.
- Social links currently point to Instagram, TikTok, WhatsApp and a general LinkedIn homepage; replace the LinkedIn URL with your profile if you want it to point to your account.


### Opening screen
The black opening screen uses the supplied `images/esthanova-logo-opening.jpg` artwork without editing or applying image filters. A short spoken introduction starts automatically where the browser permits audio autoplay; browsers that block autoplay retry on the visitor’s first interaction. Selecting **Explore** stops speech and opens the existing website. The main website pages and styling have not been redesigned in this update.

## Image loading and GitHub Pages note
The image loader now checks the common GitHub Pages locations (`images/`, `Images/`, `assets/images/`, `assets/`, and the site root) and common image extensions. GitHub Pages is case-sensitive, so the spelling and capitalization of each filename must match exactly.

For the portfolio images, place the original files in the `images` folder using these names (or keep the exact existing names referenced by your HTML):
- `esthanovacreative1` — homepage portrait
- `esthanovacreative` — about/creative image
- `graphic1` through `graphic6` — project and design samples
- `insight1` through `insight4` — analytics/insight screenshots
- `velorae.jpg` and `theo.jpg` — client review portraits

The image files themselves must be uploaded to GitHub along with the HTML/CSS/JS files. This ZIP includes the logo assets, but it cannot recreate original portfolio photographs, designs, or analytics screenshots that were not included in the uploaded source package. Do not rename image files unless you also update their matching HTML references.

## Automatic voice-over behaviour
The opening screen attempts to start its voice-over as soon as it loads. Modern browsers may block speech/audio autoplay until the visitor interacts with the page; this is a browser security restriction and cannot be bypassed by website code. If blocked, the script retries after the visitor's first ordinary interaction anywhere on the page. The visitor does not need to find or press a separate Play button.
