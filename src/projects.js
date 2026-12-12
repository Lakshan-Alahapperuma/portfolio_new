export const projects = [
  {
    id: 5,
    highlights: ['Store-specific answers from menus and documents', 'Live order updates for kitchen staff'],
    screenshot: '/previews/restaurant.webp',
    featured: true,
    title: 'AI-powered restaurant SaaS',
    category: 'Full Stack',
    shortDesc: 'I rebuilt a single-restaurant ordering app so independent restaurants can run their own branded storefronts. An AI waiter helps diners choose dishes, customize meals and manage their cart.',
    longDesc: 'Each restaurant gets its own storefront, admin portal and AI assistant on a shared platform. The live demo shows the customer experience at Saffron & Flame Kitchen.',
    features: [
      'Next.js routes customers by custom domain or restaurant slug and validates checkout for dine-in, takeaway and delivery.',
      'A Python and FastAPI assistant uses live APIs to find dishes, customize orders, update carts, suggest next steps and capture leads.',
      'Each restaurant can add PDFs, documents, Google Drive links and web pages. Hybrid retrieval combines keyword search with Gemini or OpenAI embeddings to answer questions from that restaurant’s sources.',
      'Super admins onboard and theme restaurants. NestJS, PostgreSQL, Prisma and Redis support separate accounts, menus, carts and orders for each tenant.',
      'WebSockets keep orders in sync between the admin portal and kitchen display.'
    ],
    tags: ['Next.js', 'NestJS', 'FastAPI', 'PostgreSQL', 'Redis', 'Hybrid RAG', 'WebSockets'],
    stats: { time: 'Multi-tenant SaaS', team: 'Full stack' },
    url: 'https://nmarest.netlify.app/',
    linkLabel: 'Try live demo'
  },
  {
    id: 3,
    highlights: ['Room measurements and prices update in real time', '30-day demand forecasts for showroom staff'],
    screenshot: '/previews/tilevista.webp',
    title: 'TileVista — 3D showroom and inventory management',
    category: 'Design & 3D',
    shortDesc: 'Shoppers can lay out a bathroom in 3D and see how their choices affect the price. Showroom staff can check stock and plan what to reorder.',
    longDesc: 'Our four-person team built TileVista for Alahapperuma Trade Center. A customer can enter room dimensions, try different tiles and position fixtures before buying. The same system connects the showroom to its point-of-sale inventory.',
    features: [
      'Next.js, Three.js and React Three Fiber render the room and update measurements as the layout changes.',
      'NestJS connects to the OSPOS API to keep stock levels in sync.',
      'The team used Python and XGBoost to forecast demand over 30 days and identify slow-selling products.',
      'Turborepo manages the codebase, with Prisma and MySQL for data storage.'
    ],
    tags: ['Next.js', 'Three.js', 'React Three Fiber', 'NestJS', 'MySQL', 'XGBoost'],
    stats: { time: 'Team project', team: 'Uva Wellassa University' },
    url: 'https://github.com/supunGN/TileVista-',
    linkLabel: 'View on GitHub'
  },
  {
    id: 1,
    highlights: ['Connected freight screens to Java services', 'Tested shipment workflows and deployed fixes'],
    screenshot: '/previews/freight.webp',
    title: 'NMA Freight',
    category: 'Full Stack',
    shortDesc: 'A logistics application for teams managing air and ocean shipments, customs documents and billing. I worked on the React interface and Spring Boot APIs.',
    longDesc: 'At NMA Software, I worked on both sides of the freight application. I connected React screens to Java services and helped test and deploy changes to the live system.',
    features: [
      'Built and maintained React components for freight operations.',
      'Integrated REST endpoints and implemented business logic in Spring Boot.',
      'Tested features, investigated bugs and supported production deployments.'
    ],
    tags: ['React.js', 'Java', 'Spring Boot', 'REST APIs'],
    stats: { time: 'Production', team: 'NMA Software' },
    url: 'https://nmafreight.com',
    linkLabel: 'Visit NMA Freight'
  },
  {
    id: 2,
    highlights: ['Connected the inquiry form to a Java service', 'Deployed the frontend and API separately'],
    screenshot: '/previews/software.webp',
    title: 'NMA Software Company Website',
    category: 'Web Applications',
    shortDesc: 'A responsive company website where prospective clients can explore software and automation services and start a project inquiry.',
    longDesc: 'I built the company website with HTML and CSS and used Java Spring Boot to handle inquiries. The frontend and backend run on separate hosting services.',
    features: [
      'Designed responsive page layouts for phones and desktops.',
      'Connected the inquiry form to a Spring Boot service.',
      'Deployed the frontend to Netlify and the backend to DailyRazor.'
    ],
    tags: ['HTML', 'CSS', 'Spring Boot', 'Netlify', 'DailyRazor'],
    stats: { time: 'Production', team: 'NMA Software' },
    url: 'https://nmasoftware.netlify.app',
    linkLabel: 'Visit NMA Software'
  },
  {
    id: 4,
    highlights: ['Digital vaccination records and certificates', 'Separate dashboards for clinic staff and owners'],
    // Photo by Angel Luciano, https://unsplash.com/photos/grionYjZ28s
    cover: '/previews/vetiplus.webp',
    title: 'VetiPlus — Veterinary care and grooming',
    category: 'Full Stack',
    shortDesc: 'Pet owners can book veterinary visits and grooming appointments, pay online and keep vaccination records together with their pet’s medical history.',
    longDesc: 'I worked on VetiPlus with a team to bring pet care and grooming into one application. The platform uses object-oriented PHP and MySQL to connect each pet’s profile to appointments and clinical records.',
    features: [
      'Pet profiles include vaccination logs and medical certificates.',
      'Booking, payment and notification features support both types of appointment.',
      'Staff manage records through role-based dashboards, while owners can join community discussions.'
    ],
    tags: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    stats: { time: 'Completed', team: 'Team project' }
  }
]
