import { TeamMember, BlogPost } from './types';

export const teamMembers: TeamMember[] = [
  {
    name: "AHUMUZA ARIYO NIMUSIIMA",
    regNumber: "21/U/1657",
    profilePic: "/images/team/ahumuza.jpg"
  },
  {
    name: "OJOK EMMANUEL NSUBUGA",
    regNumber: "21/U/06816/PS",
    profilePic: "/images/team/ojok.jpg"
  },
  {
    name: "SERUMAGA CONRAD",
    regNumber: "22/U/6881",
    profilePic: "/images/team/serumaga.jpg"
  },
  {
    name: "KAHUMA ANDREW",
    regNumber: "21/U/04644/PS",
    profilePic: "/images/team/kahuma.jpg"
  }
];

export const samplePosts: BlogPost[] = [
  {
    id: "1",
    title: "Project Inception and Planning Phase",
    content: "Today marks the beginning of our journey in developing the Baby Steps app. We've outlined our core objectives and created a preliminary timeline for development phases. Our team has identified key milestones and established the foundational architecture for the application. We're focusing on creating an engaging and culturally relevant learning experience for Ugandan children.\n\nKey achievements:\n- Defined project scope and objectives\n- Created initial wireframes\n- Established development timeline\n- Assigned team responsibilities\n\nNext Steps:\n1. Begin user research phase\n2. Create detailed wireframes\n3. Set up development environment\n4. Start prototyping key features\n\nChallenges and Considerations:\n- Ensuring cultural authenticity in content\n- Designing for various age groups\n- Balancing educational value with engagement\n- Technical constraints for rural areas\n\nWe're excited about the journey ahead and committed to creating an impactful learning tool for Ugandan children.",
    author: teamMembers[0],
    date: "2024-03-15",
    readTime: "3 min read",
    previewImage: "/images/blog/inception.jpg"
  },
  {
    id: "2",
    title: "User Research and Cultural Integration",
    content: "We conducted extensive research on Ugandan cultural elements that would be most beneficial for early childhood learning. Our findings have helped shape the direction of our application's content and design approach.\n\nKey insights:\n- Traditional storytelling methods\n- Local music and dance elements\n- Cultural symbols and their meanings\n- Age-appropriate learning patterns\n\nMethodology:\n1. Interviews with educators\n2. Parent focus groups\n3. Cultural expert consultations\n4. Literature review\n\nKey Findings:\n- Strong oral tradition influence\n- Importance of community learning\n- Role of music in education\n- Value of visual storytelling\n\nNext Phase:\n- Incorporating findings into design\n- Creating culturally relevant content\n- Developing learning modules\n- Testing with target audience",
    author: teamMembers[1],
    date: "2024-03-14",
    readTime: "5 min read",
    previewImage: "/images/blog/research.jpg"
  },
  {
    id: "3",
    title: "Technical Architecture Design",
    content: "Today we finalized our technical architecture design, focusing on creating a scalable and maintainable solution. We've chosen React for the frontend development, ensuring a smooth and responsive user experience.\n\nArchitecture Overview:\n1. Frontend: React with TypeScript\n2. State Management: Context API\n3. Styling: Tailwind CSS\n4. Asset Management: CDN\n\nKey Considerations:\n- Offline functionality\n- Performance optimization\n- Accessibility features\n- Mobile-first approach\n\nTechnical Decisions:\n- Progressive Web App (PWA)\n- Responsive design principles\n- Modular component structure\n- Efficient asset loading\n\nNext Steps:\n1. Setting up development environment\n2. Creating component library\n3. Implementing core features\n4. Performance testing",
    author: teamMembers[2],
    date: "2024-03-13",
    readTime: "4 min read",
    previewImage: "/images/blog/architecture.jpg"
  },
  {
    id: "4",
    title: "UI/UX Design Progress",
    content: "Our team has made significant progress in designing the user interface. We're focusing on creating an intuitive and engaging experience for young learners.\n\nDesign Principles:\n1. Child-friendly interface\n2. Cultural relevance\n3. Accessibility\n4. Visual engagement\n\nKey Features:\n- Interactive elements\n- Progress tracking\n- Reward system\n- Parent dashboard\n\nUser Testing Results:\n- Positive feedback on colors\n- Navigation improvements needed\n- Audio features well-received\n- Touch interactions intuitive\n\nNext Phase:\n1. Implementing feedback\n2. Refining animations\n3. Creating additional assets\n4. Accessibility testing",
    author: teamMembers[3],
    date: "2024-03-12",
    readTime: "3 min read",
    previewImage: "/images/blog/ui-design.jpg"
  },
  {
    id: "5",
    title: "Content Development Strategy",
    content: "We've developed a comprehensive strategy for creating and managing educational content within the app. This includes guidelines for cultural authenticity and age-appropriate learning materials.\n\nContent Framework:\n1. Age-appropriate modules\n2. Cultural integration\n3. Interactive elements\n4. Progress tracking\n\nLearning Objectives:\n- Cultural awareness\n- Language development\n- Motor skills\n- Social interaction\n\nContent Types:\n- Interactive stories\n- Educational games\n- Music and dance\n- Art activities\n\nDevelopment Process:\n1. Research phase\n2. Content creation\n3. Expert review\n4. User testing",
    author: teamMembers[0],
    date: "2024-03-11",
    readTime: "4 min read",
    previewImage: "/images/blog/content.jpg"
  },
  {
    id: "6",
    title: "Sprint Planning and Milestones",
    content: "We've organized our development schedule into sprints, with clear milestones and deliverables for each phase of the project.\n\nSprint Structure:\n1. Two-week iterations\n2. Daily standups\n3. Sprint reviews\n4. Retrospectives\n\nKey Milestones:\n- MVP development\n- User testing phase\n- Content integration\n- Beta release\n\nDeliverable Timeline:\n1. Core features (Week 4)\n2. Content system (Week 6)\n3. User testing (Week 8)\n4. Final release (Week 12)\n\nRisk Management:\n- Technical challenges\n- Resource allocation\n- Timeline adjustments\n- Quality assurance",
    author: teamMembers[1],
    date: "2025-01-10",
    readTime: "3 min read",
    previewImage: "/images/blog/planning.jpg"
  }
];