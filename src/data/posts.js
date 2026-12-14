import tech from "../assets/images/tech.webp";
import productivity from "../assets/images/productivity.webp";
import design from "../assets/images/design.webp";

export const categories = ["All", "Technology", "Productivity", "Design"];

const posts = [
  {
    id: 1,
    title: "The Future of Web Development",
    excerpt:
      "Exploring the latest trends and technologies shaping the future of web development in 2024.",
    category: "Technology",
    date: "Nov 20, 2025",
    author: "John Doe",
    image: tech,
    intro:
      "The landscape of web development is constantly evolving, and 2024 promises to bring exciting new changes that will shape how we build and interact with web applications.",
    sections: [
      {
        title: "The Rise of Modern Frameworks",
        text: "The rise of modern frameworks like React, Vue, and Svelte has revolutionized how developers approach building user interfaces. These tools provide powerful abstractions that make it easier to create complex, interactive applications while maintaining clean and maintainable code.",
      },
      {
        title: "Performance and User Experience",
        text: "Web performance has become more critical than ever. Users expect lightning-fast load times and smooth interactions. Modern web development focuses heavily on optimizing performance through techniques like code splitting, lazy loading, and efficient caching strategies.",
      },
      {
        title: "The Rise of AI Integration",
        text: "Artificial intelligence is becoming increasingly integrated into web applications, from chatbots and recommendation systems to advanced analytics and personalization features. This trend is only expected to grow as AI technologies become more accessible.",
      },
      {
        title: "Web3 and Decentralization",
        text: "The concept of Web3 and decentralized applications is gaining traction. Blockchain technology is being explored for various use cases beyond cryptocurrency, including identity management, content distribution, and more.",
      },
      {
        title: "Conclusion",
        text: "The future of web development is bright and full of possibilities. By staying up-to-date with the latest technologies and best practices, developers can create amazing experiences that push the boundaries of what's possible on the web.",
      },
    ],
  },
  {
    id: 2,
    title: "Mastering Productivity",
    excerpt:
      "Proven strategies and tools to boost your productivity and achieve your goals faster.",
    category: "Productivity",
    date: "Nov 18, 2025",
    author: "Jane Smith",
    image: productivity,
    intro:
      "Productivity is not about doing more things — it is about doing the right things with focus. Small changes in how you plan and work can lead to big results over time.",
    sections: [
      {
        title: "Start With Clear Goals",
        text: "Every productive day starts with knowing what matters most. Break big goals into small, specific tasks and decide on the top three things you want to finish before the day ends.",
      },
      {
        title: "Protect Your Focus",
        text: "Notifications and constant context switching are the biggest enemies of deep work. Try time-blocking your calendar and working in focused 50-minute sessions followed by short breaks.",
      },
      {
        title: "Use the Right Tools",
        text: "A simple task manager, a calendar and a note-taking app are often all you need. The best tool is the one you actually use every day, so keep your system simple.",
      },
      {
        title: "Rest Is Part of the Work",
        text: "Sleep, movement and breaks are not a waste of time. Rested people make better decisions, solve problems faster and stay motivated for longer.",
      },
      {
        title: "Conclusion",
        text: "Mastering productivity is a journey, not a destination. Experiment with these strategies, keep what works for you and build habits that make progress feel natural.",
      },
    ],
  },
  {
    id: 3,
    title: "Design Principles That Matter",
    excerpt:
      "Essential design principles every creator should know to build stunning user experiences.",
    category: "Design",
    date: "Nov 15, 2025",
    author: "Alex Johnson",
    image: design,
    intro:
      "Great design is not only about looking good. It is about communicating clearly and making products easy and enjoyable to use.",
    sections: [
      {
        title: "Visual Hierarchy",
        text: "Size, color and spacing guide the eye. The most important element on the page should be the easiest to notice, while supporting details stay quietly in the background.",
      },
      {
        title: "Consistency",
        text: "Using the same colors, fonts and components across a product builds trust. Users learn the interface once and can then move through it without thinking.",
      },
      {
        title: "White Space",
        text: "Empty space is not wasted space. Generous spacing makes content easier to read and gives every element room to breathe.",
      },
      {
        title: "Accessibility",
        text: "Good design works for everyone. Sufficient color contrast, readable font sizes and clear focus states make your product usable by more people.",
      },
      {
        title: "Conclusion",
        text: "These principles are simple, but applying them consistently is what separates average interfaces from stunning user experiences.",
      },
    ],
  },
  {
    id: 4,
    title: "Building Scalable Applications",
    excerpt:
      "Learn how to architect and build applications that can scale to millions of users.",
    category: "Technology",
    date: "Nov 12, 2025",
    author: "John Doe",
    image: tech,
    intro:
      "Scalability is the ability of an application to handle growth — more users, more data and more features — without falling apart.",
    sections: [
      {
        title: "Plan the Architecture",
        text: "Separate your application into clear layers and modules. A well-structured codebase is easier to grow, test and hand over to new developers.",
      },
      {
        title: "Cache Everything You Can",
        text: "Caching frequently requested data in memory or at the edge dramatically reduces the load on your servers and keeps response times low.",
      },
      {
        title: "Scale Horizontally",
        text: "Instead of buying one bigger server, run several smaller instances behind a load balancer. This approach is cheaper and keeps the app online if one instance fails.",
      },
      {
        title: "Measure and Monitor",
        text: "You cannot improve what you do not measure. Logs, metrics and alerts help you find bottlenecks before your users notice them.",
      },
      {
        title: "Conclusion",
        text: "Scalable applications are built step by step. Start simple, measure constantly and improve the parts that really need it.",
      },
    ],
  },
  {
    id: 5,
    title: "The Art of Remote Work",
    excerpt: "Tips and best practices for thriving in a remote work environment.",
    category: "Productivity",
    date: "Nov 10, 2025",
    author: "Jane Smith",
    image: productivity,
    intro:
      "Remote work gives us freedom and flexibility, but it also requires new habits to stay productive, connected and healthy.",
    sections: [
      {
        title: "Create a Dedicated Workspace",
        text: "A quiet corner with a good chair, a desk and natural light helps your brain switch into work mode — and out of it when the day is done.",
      },
      {
        title: "Over-communicate",
        text: "In a remote team nobody can see what you are doing. Share progress regularly, write clear messages and do not be afraid to ask questions.",
      },
      {
        title: "Keep a Routine",
        text: "Start and finish work at similar times every day. A predictable routine protects your personal time and prevents burnout.",
      },
      {
        title: "Stay Connected",
        text: "Short video calls, virtual coffee breaks and team chats keep relationships strong even when everyone is in a different city.",
      },
      {
        title: "Conclusion",
        text: "Remote work is a skill. With the right environment, communication and routine, you can be happier and more productive than ever.",
      },
    ],
  },
  {
    id: 6,
    title: "Color Theory in Digital Design",
    excerpt:
      "Understanding how color affects user perception and behavior in digital products.",
    category: "Design",
    date: "Nov 8, 2025",
    author: "Alex Johnson",
    image: design,
    intro:
      "Color is one of the most powerful tools a designer has. It sets the mood, guides attention and can even influence decisions.",
    sections: [
      {
        title: "The Color Wheel",
        text: "Complementary, analogous and triadic color schemes give you a reliable starting point for creating harmonious palettes.",
      },
      {
        title: "Psychology of Color",
        text: "Blue feels calm and trustworthy, red creates urgency and green is linked to growth. Choose colors that match the message of your product.",
      },
      {
        title: "Contrast and Readability",
        text: "Text must stand out from its background. Always check contrast ratios so that content stays readable for every user.",
      },
      {
        title: "Using a Primary Color",
        text: "Pick one strong primary color for actions like buttons and links. Using it consistently teaches users where to click.",
      },
      {
        title: "Conclusion",
        text: "Thoughtful use of color makes digital products more beautiful, more usable and more memorable.",
      },
    ],
  },
];

export default posts;
