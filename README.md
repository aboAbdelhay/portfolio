# Portfolio

My portfolio: experience, projects, certificates and CV.

**Live site:** https://aboabdelhay.github.io/portfolio/

## Structure

| Path | What it holds |
|---|---|
| `index.html` | The whole page |
| `style.css` | All styles |
| `img/` | Photo and project screenshots |
| `certificates/` | Certificate images |
| `cv/` | The CV linked from the page |

Plain HTML and CSS, with no build step. Open `index.html` to run it.

## Adding the Route Academy certificate

1. Save the image as `certificates/route-mern.jpg`.
2. In `index.html`, find `id="route-mern"` and replace the `<span>` with `<img src="certificates/route-mern.jpg" alt="Full-Stack Web Development Diploma certificate">`.

The CV already links to `#route-mern`, so it needs no change.
