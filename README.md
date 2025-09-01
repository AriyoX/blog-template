# Blog Template

A modern, responsive blog template built with **React**, **TypeScript**, and **Tailwind CSS**.
It provides a clean, professional design with dark/light theme support and is suitable for personal blogs, project documentation, or team showcases.

## Features

* Modern, responsive layout
* Dark/light theme toggle
* Mobile-first design
* Optimized for fast performance
* TypeScript for type safety
* Tailwind CSS for styling
* Easy content management
* SEO-friendly structure

## Getting Started

### Prerequisites

* Node.js (version 16 or higher)
* npm or yarn package manager

### Installation

1. Fork this repository and clone it:

```bash
git clone <your-forked-repository-url>
cd blog-template
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Customization Guide

### 1. Adding Your Content

#### Team Members

Edit `src/data.ts` to add team members:

```typescript
export const teamMembers: TeamMember[] = [
  {
    name: "Your Name",
    regNumber: "Your ID/Registration",
    profilePic: "/images/team/your-photo.jpg"
  },
  // Add more members...
];
```

#### Blog Posts

Add posts to `samplePosts` in `src/data.ts`:

```typescript
export const samplePosts: BlogPost[] = [
  {
    id: "unique-id",
    title: "Blog Post Title",
    content: "Your content here...",
    author: teamMembers[0],
    date: "2024-01-15",
    readTime: "5 min read",
    previewImage: "/images/blog/your-image.jpg"
  },
];
```

### 2. Adding Images

* Team member photos: place in `public/images/team/`
* Blog post images: place in `public/images/blog/`

You can use placeholder images during development.

### 3. Customizing Styling

* Edit `src/index.css` for global color variables.
* Update `tailwind.config.js` to adjust color palette, typography, spacing, and breakpoints.
* Individual components can be found in `src/components/`.

### 4. Site Configuration

* Update page title, meta tags, and favicon in `index.html`.
* Modify navigation in `src/components/Layout.tsx`.

## Project Structure

```
blog-template/
├── public/
│   ├── favicon.png
│   └── images/
│       ├── blog/     
│       └── team/     
├── src/
│   ├── components/
│   ├── hooks/
│   ├── pages/
│   ├── App.tsx
│   ├── data.ts
│   ├── types.ts
│   ├── index.css
│   └── main.tsx
├── package.json
└── README.md
```

## Content Management

### Best Practices

* Use unique IDs for posts
* Keep titles under 60 characters for SEO
* Write content with simple formatting (markdown style supported)
* Estimate read time at \~200–250 words per minute
* Optimize image file sizes

### Categories or Tags

Extend `BlogPost` in `src/types.ts`:

```typescript
export interface BlogPost {
  // existing fields...
  categories?: string[];
  tags?: string[];
}
```

Then update your data and components as needed.

## Development

### Scripts

* `npm run dev` — start dev server
* `npm run build` — build for production
* `npm run preview` — preview production build
* `npm run lint` — run ESLint

### Adding Dependencies

```bash
npm install package-name
# for dev dependencies
npm install -D package-name
```

## Deployment

* **Vercel (recommended)**: connect your forked repo and deploy.
* **Netlify**: build (`npm run build`) and upload the `dist` folder.
* **GitHub Pages**: use `gh-pages` package to publish `dist`.
* **Traditional Hosting**: build and upload the `dist` folder.

## Troubleshooting

* Images not loading → check file paths and `public/` directory
* Build errors → review TypeScript types and imports
* Styling issues → confirm Tailwind classes and config

## Browser Support

Tested on:

* Chrome (latest)
* Firefox (latest)
* Safari (latest)
* Edge (latest)

## License

Licensed under the [MIT License](LICENSE).

## Credits

Built with:

* [React](https://reactjs.org/)
* [TypeScript](https://www.typescriptlang.org/)
* [Tailwind CSS](https://tailwindcss.com/)
* [Vite](https://vitejs.dev/)