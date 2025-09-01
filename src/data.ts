import { TeamMember, BlogPost } from './types';

export const teamMembers: TeamMember[] = [
  {
    name: "Team Member 1",
    regNumber: "REG001",
    profilePic: "https://via.placeholder.com/150x150?text=Team+Member+1"
  },
  {
    name: "Team Member 2",
    regNumber: "REG002",
    profilePic: "https://via.placeholder.com/150x150?text=Team+Member+2"
  },
  {
    name: "Team Member 3",
    regNumber: "REG003",
    profilePic: "https://via.placeholder.com/150x150?text=Team+Member+3"
  },
  {
    name: "Team Member 4",
    regNumber: "REG004",
    profilePic: "https://via.placeholder.com/150x150?text=Team+Member+4"
  }
];

export const samplePosts: BlogPost[] = [
  {
    id: "1",
    title: "Getting Started with Your Blog",
    content: "Welcome to your new blog! This is a sample blog post to demonstrate the functionality of your blogging platform. You can customize this content, add your own posts, and make this blog truly yours.\n\nThis platform includes:\n- Responsive design that works on all devices\n- Dark/light theme toggle\n- Clean, modern interface\n- Easy content management\n- Fast loading times\n\nTo get started:\n1. Replace this sample content with your own\n2. Add your team members information\n3. Customize the styling to match your brand\n4. Add your own images and content\n\nHappy blogging!",
    author: teamMembers[0],
    date: "2024-01-15",
    readTime: "3 min read",
    previewImage: "https://via.placeholder.com/800x400?text=Blog+Post+1"
  },
  {
    id: "2",
    title: "Customizing Your Blog Theme",
    content: "One of the great features of this blog template is the built-in theme customization. You can easily switch between light and dark modes, and even customize the colors to match your brand.\n\nKey customization options:\n- Theme toggle (light/dark)\n- Color scheme customization\n- Typography options\n- Layout modifications\n- Component styling\n\nTo customize your theme:\n1. Edit the CSS variables in index.css\n2. Modify the Tailwind configuration\n3. Update component styles as needed\n4. Test across different devices\n\nThe theme system is built with accessibility in mind, ensuring your blog looks great for all users.",
    author: teamMembers[1],
    date: "2024-01-20",
    readTime: "4 min read",
    previewImage: "https://via.placeholder.com/800x400?text=Blog+Post+2"
  },
  {
    id: "3",
    title: "Adding New Blog Posts",
    content: "Adding new blog posts to your site is straightforward. All blog data is managed through the data.ts file, making it easy to add, edit, or remove posts without touching the component code.\n\nSteps to add a new post:\n1. Open src/data.ts\n2. Add a new BlogPost object to the samplePosts array\n3. Include all required fields (id, title, content, author, date, readTime)\n4. Optionally add a previewImage\n5. Save the file and your new post will appear\n\nBest practices:\n- Use unique IDs for each post\n- Keep titles concise but descriptive\n- Include estimated read times\n- Use high-quality preview images\n- Write engaging content that provides value to your readers\n\nYour blog will automatically handle the display, routing, and organization of your posts.",
    author: teamMembers[2],
    date: "2024-01-25",
    readTime: "3 min read",
    previewImage: "https://via.placeholder.com/800x400?text=Blog+Post+3"
  },
  {
    id: "4",
    title: "Working with Images and Media",
    content: "This blog template supports various types of media including images, and provides placeholder support for when you're getting started.\n\nImage best practices:\n- Use web-optimized formats (WebP, JPEG, PNG)\n- Include alt text for accessibility\n- Optimize file sizes for fast loading\n- Use consistent aspect ratios\n- Consider mobile viewing experience\n\nFor team member photos:\n1. Add images to the public/images/team/ directory\n2. Update the profilePic paths in teamMembers array\n3. Use square images (1:1 aspect ratio) for best results\n\nFor blog post images:\n1. Add images to public/images/blog/ directory\n2. Update the previewImage paths in your blog posts\n3. Use landscape images (16:9 or similar) for preview images\n\nRemember to respect copyright and only use images you have permission to use.",
    author: teamMembers[3],
    date: "2024-02-01",
    readTime: "4 min read",
    previewImage: "https://via.placeholder.com/800x400?text=Blog+Post+4"
  },
  {
    id: "5",
    title: "Deployment and Going Live",
    content: "Once you've customized your blog and added your content, you're ready to deploy it and share it with the world. This blog template is built with modern web technologies that make deployment simple.\n\nDeployment options:\n- Vercel (recommended for React apps)\n- Netlify\n- GitHub Pages\n- Traditional web hosting\n\nSteps for deployment:\n1. Build your project using 'npm run build'\n2. Test the production build locally\n3. Choose your hosting platform\n4. Follow the platform-specific deployment guide\n5. Configure your custom domain (optional)\n\nMaintenance tips:\n- Regularly update dependencies\n- Monitor site performance\n- Keep content fresh and updated\n- Backup your content regularly\n- Monitor for broken links or images\n\nCongratulations on launching your new blog!",
    author: teamMembers[0],
    date: "2024-02-05",
    readTime: "5 min read",
    previewImage: "https://via.placeholder.com/800x400?text=Blog+Post+5"
  }
];
