# Documentation Template

A clean, reusable documentation website template for GitHub Pages, built with only HTML, CSS, and vanilla JavaScript. All content is data-driven from JSON files.

## Features

- 100% data-driven from JSON
- No frameworks or build tools
- Fixed sidebar navigation
- Active section highlighting
- Smooth scrolling
- Responsive design
- Support for multiple content types

## Quick Start

1. Copy this template to your project
2. Edit `data/site.json` with your project info
3. Edit `data/docs.json` with your documentation
4. Deploy to GitHub Pages

## Project Structure

```
docs-template/
├── index.html       # Main HTML structure
├── style.css        # Styling
├── script.js        # JavaScript logic
├── data/
│   ├── site.json    # Site configuration
│   └── docs.json    # Documentation content
└── assets/          # Put images and other assets here
```

## How to Use

### Customize Site Info

Edit `data/site.json`:

```json
{
  "title": "Your Project Title",
  "description": "Your project description",
  "author": "Your Name",
  "github": "https://github.com/yourusername/yourrepo"
}
```

### Add Documentation

Edit `data/docs.json` to add your documentation sections. The template supports these content types:

#### Text

```json
{
  "id": "overview",
  "title": "Overview",
  "type": "text",
  "content": "Your text here"
}
```

#### List

```json
{
  "id": "features",
  "title": "Features",
  "type": "list",
  "content": ["Item 1", "Item 2", "Item 3"]
}
```

#### Steps (ordered list)

```json
{
  "id": "installation",
  "title": "Installation",
  "type": "steps",
  "content": ["Step 1", "Step 2", "Step 3"]
}
```

#### Code Block

```json
{
  "id": "code-example",
  "title": "Code Example",
  "type": "code",
  "language": "bash",
  "content": "npm install && npm start"
}
```

#### Table

```json
{
  "id": "status",
  "title": "Feature Status",
  "type": "table",
  "headers": ["Feature", "Status"],
  "rows": [
    ["Feature 1", "Complete"],
    ["Feature 2", "In Progress"]
  ]
}
```

#### Image

```json
{
  "id": "screenshot",
  "title": "Screenshot",
  "type": "image",
  "src": "assets/screenshot.png",
  "alt": "Screenshot description",
  "width": "100%"
}
```

## Deploy to GitHub Pages

1. Create a repository on GitHub
2. Push your code to the repository
3. Go to your repository's Settings
4. Scroll down to the "Pages" section
5. Under "Source", select the branch (usually `main` or `gh-pages`) and the folder (`/` or `/docs`)
6. Click "Save"

Your documentation will be available at `https://yourusername.github.io/yourrepo/`

## Customization

- Modify `style.css` to change the appearance
- Modify `script.js` to add new features
- Add assets to the `assets/` folder

## License

MIT
