
const caseStudies = {
  finora: {
    slug: "finora",
    number: "01",
    name: "Finora",
    category: "UI/UX Design · Mobile App Concept",
    tagline: "Take control of your money, one step at a time.",
    summary:
      "A personal finance management app concept designed to help young adults track their money, manage budgets and build healthier financial habits.",

    role: "UI/UX Designer · Individual concept",
    contribution: "I independently shaped the Finora concept, defined its intended audience and core scope, organised the information architecture, created low-fidelity wireframes, designed 12 high-fidelity mobile screens, established reusable UI foundations and built the clickable Figma prototype.",
    platform: "Android & iOS concept",
    tools: "Figma",
    projectType: "Self-initiated concept",

    heroImage: `${import.meta.env.BASE_URL}images/Finora/finora-cover.png`,
    overviewImage: `${import.meta.env.BASE_URL}images/Finora/finora-overview.png`,
    screensImage: `${import.meta.env.BASE_URL}images/Finora/finora-screens.png`,

    designUrl:
      "https://www.figma.com/design/CPIussgBmUPgeJLOFeteAL",
    designSystemUrl:
      "https://www.figma.com/design/ZvIB6Q5aUQYjw124fXCngv",

    overview:
      "Finora is a personal finance management mobile app concept created to make everyday money management easier and more understandable for young adults in Sri Lanka. The concept focuses on simple expense tracking, budgeting, savings goals and clear financial summaries.",

    challenge:
      "Design hypothesis (not a finding from formal user research): young adults may find it difficult to keep track of daily spending, understand where their money goes and maintain consistent saving habits. Finora explores whether a clearer, more organised interface could make these everyday tasks easier to manage.",

    goal:
      "Design a simple and approachable mobile experience that helps users record transactions, understand spending patterns, manage budgets and monitor savings goals from one place.",

    audience:
      "Sri Lankan young adults aged 18–30, including university students and early-career professionals who want a clearer view of their personal finances.",

    approach: [
      {
        title: "01. Define the concept",
        description:
          "Established the product purpose, target audience, core problem, scope and key features for a personal finance management experience."
      },
      {
        title: "02. Structure the experience",
        description:
          "Organised the main navigation around Home, Activity, Budgets, Goals and Profile, with a central action for adding transactions."
      },
      {
        title: "03. Build the visual direction",
        description:
          "Created the visual foundation using a calm colour palette, clear typography, consistent spacing and reusable interface components."
      },
      {
        title: "04. Design the interface",
        description:
          "Developed low-fidelity wireframes and translated the selected direction into 12 high-fidelity mobile screens."
      },
      {
        title: "05. Connect the experience",
        description:
          "Created a clickable Figma prototype to demonstrate the main navigation and screen-to-screen interactions."
      }
    ],

    features: [
      {
        title: "Financial dashboard",
        description:
          "A central overview of the user's balance, income, expenses and recent transactions."
      },
      {
        title: "Transaction tracking",
        description:
          "Manual income and expense recording with categories and transaction history."
      },
      {
        title: "Budget management",
        description:
          "Budget categories that help users monitor their spending against planned limits."
      },
      {
        title: "Savings goals",
        description:
          "A dedicated space to create and monitor personal savings goals."
      },
      {
        title: "Activity and reports",
        description:
          "An organised view of transaction activity and spending information."
      },
      {
        title: "Profile and settings",
        description:
          "A central place for personal preferences and account-related settings."
      }
    ],

    screens: [
      {
        title: "Welcome experience",
        description:
          "Introduces the product and provides an entry point into the app.",
        image: `${import.meta.env.BASE_URL}images/Finora/finora-welcome.png`
      },
      {
        title: "Home dashboard",
        description:
          "Displays the balance summary, income, expenses, quick actions and recent transactions.",
        image: `${import.meta.env.BASE_URL}images/Finora/finora-dashboard.png`
      },
      {
        title: "Activity",
        description:
          "Helps users review their recorded financial transactions.",
        image: `${import.meta.env.BASE_URL}images/Finora/finora-activity.png`
      },
      {
        title: "Budgets",
        description:
          "Presents budget information in an organised and easy-to-scan layout.",
        image: `${import.meta.env.BASE_URL}images/Finora/finora-budgets.png`
      },
      {
        title: "Savings goals",
        description:
          "Helps users view their savings targets and progress.",
        image: `${import.meta.env.BASE_URL}images/Finora/finora-goals.png`
      }
    ],

    designDecisions: [
      {
        title: "A focused navigation structure",
        description:
          "The five main destinations keep frequently used financial features easy to find. The central Add Transaction action gives transaction recording a clear place in the experience."
      },
      {
        title: "Clear financial summaries",
        description:
          "The dashboard gives priority to the total balance and income and expense summaries, helping users understand their financial position at a glance."
      },
      {
        title: "Consistent interface patterns",
        description:
          "Reusable components, consistent spacing and clear visual hierarchy help maintain a coherent experience across the screens."
      },
      {
        title: "Sri Lankan currency context",
        description:
          "The initial concept uses LKR so the interface feels relevant to its intended Sri Lankan audience, while the product concept can be extended to other currencies."
      }
    ],

    palette: [
      {
        name: "Deep Navy",
        hex: "#17324D",
        usage: "Primary brand colour"
      },
      {
        name: "Emerald",
        hex: "#16A37A",
        usage: "Positive actions and highlights"
      },
      {
        name: "Background",
        hex: "#F7F9FA",
        usage: "Main application background"
      },
      {
        name: "White",
        hex: "#FFFFFF",
        usage: "Cards and content surfaces"
      }
    ],

    typography: {
      name: "Inter",
      description:
        "Inter is used for its clean appearance and readability across headings, labels, figures and supporting text."
    },

    highlights: [
      "12 high-fidelity mobile screens",
      "Low-fidelity wireframes",
      "Reusable UI foundations and components",
      "Brand colours and typography",
      "Clickable Figma prototype",
      "UX case-study documentation"
    ],

    limitations: [
      "Finora is a self-initiated design concept, not a launched financial product.",
      "The prototype demonstrates navigation and screen interactions; it does not store transactions or update balances.",
      "Displayed financial figures and transactions are illustrative.",
      "The concept does not include bank integration, payments, transfers, loans, cryptocurrency, investments or financial advice.",
      "No formal user testing or validated usability outcomes are claimed."
    ],

    learnings: [
      "A clear information hierarchy is especially important when presenting financial information.",
      "Consistent components help create a more coherent experience across multiple screens.",
      "Designing around a specific audience helps guide product scope and interface decisions.",
      "A clickable prototype helps communicate how individual screens connect into a larger experience."
    ],

    nextSteps: [
      "Conduct user interviews and usability testing with the intended audience.",
      "Improve the experience based on feedback.",
      "Explore accessibility and additional currency requirements.",
      "Develop a functional implementation if the concept is taken further."
    ]
  },

  daytrace: {
    slug: "daytrace",
    number: "02",
    name: "DayTrace Kegalle",
    category: "Full-Stack Web Application",
    tagline: "Discover Hidden Gems, Plan Your Perfect Day Journey.",
    summary:
      "An individually developed, location-based tourist day-visit planner that helps visitors discover attractions and organise day trips around the Kegalle area.",

    role: "Individual Full-Stack Developer",
    contribution: "I completed the project individually, including requirements analysis, stakeholder interviews, SRS documentation, system design, frontend and backend implementation, database integration, manual testing and final presentation. Four assigned peers participated as stakeholders, not as developers.",
    platform: "Web application",
    tools:
      "React.js, Vite, Tailwind CSS, Node.js, Express.js, MongoDB Atlas, Mongoose, Leaflet and OpenStreetMap",
    projectType: "Individual university project",

    heroImage: `${import.meta.env.BASE_URL}images/DayTrace/daytrace-cover.png`,

    overview:
      "DayTrace Kegalle is a location-based tourist day-visit planner developed individually as part of the University of Moratuwa BIT programme, under the ITE2953 – Programming Group Project module. The application focuses on helping visitors discover local attractions within approximately 25 km of the Kegalle area and organise their own day journeys. Although the academic module is titled Programming Group Project, the application analysis, design, implementation, testing and documentation were completed individually. Four assigned peers participated as stakeholders to help identify and validate requirements.",

    challenge:
      "Visitors may find it difficult to discover lesser-known attractions around Kegalle and gather useful destination information in one place. Planning a short trip can also involve checking different sources to understand attraction locations and organise a suitable visiting order.",

    goal:
      "Develop a web application that brings local attraction discovery, destination information, interactive maps and day-visit planning features together in one platform.",

    audience:
      "People interested in exploring attractions around Kegalle, including local visitors, families, first-time visitors and travellers planning short day trips.",

    research: {
      title: "Stakeholder Research & Requirements",
      description:
        "Requirements were explored through potential-user interviews and stakeholder involvement before the application was designed and implemented.",
      activities: [
        {
          title: "Potential-user interviews",
          description:
            "Conducted three interviews with potential users to understand their perspectives, information needs and challenges when discovering local attractions and planning day visits."
        },
        {
          title: "Stakeholder involvement",
          description:
            "Worked with four assigned peer stakeholders representing different visitor perspectives. Their involvement supported requirement identification and validation; they were not members of the development team."
        },
        {
          title: "SRS peer assessment",
          description:
            "Prepared an initial Software Requirements Specification (SRS) and obtained peer assessment to review the requirements and identify areas for improvement."
        },
        {
          title: "Final SRS submission",
          description:
            "Refined the requirements documentation and submitted the final SRS as part of the academic project deliverables."
        }
      ]
    },

    approach: [
      {
        title: "01. Problem definition",
        description:
          "Identified the local tourism discovery and day-visit planning problem, established the target area and defined the project objectives."
      },
      {
        title: "02. Stakeholder research",
        description:
          "Conducted three potential-user interviews and involved four assigned peers as stakeholders to identify and validate system requirements."
      },
      {
        title: "03. Requirements analysis & system design",
        description:
          "Prepared the Software Requirements Specification, incorporated peer assessment and developed the system design before implementation."
      },
      {
        title: "04. Full-stack implementation",
        description:
          "Individually developed the frontend, backend, database integration, attraction management features and map-based functionality."
      },
      {
        title: "05. Testing & verification",
        description:
          "Performed manual testing to verify the implemented features and recorded the results in the project report."
      },
      {
        title: "06. Documentation & presentation",
        description:
          "Completed the final project report, presentation slides and project video, and presented the completed work during the viva."
      }
    ],

    features: [
      {
        title: "Attraction discovery",
        description:
          "Browse local tourist attractions and explore information about destinations around the Kegalle area."
      },
      {
        title: "Search and filtering",
        description:
          "Find attractions using the available search and category-filtering options."
      },
      {
        title: "Attraction details & galleries",
        description:
          "View destination descriptions, relevant information and image galleries."
      },
      {
        title: "Interactive map",
        description:
          "Explore attraction locations through an interactive map powered by Leaflet and OpenStreetMap."
      },
      {
        title: "Favourites",
        description:
          "Add attractions to a favourites list for convenient access during exploration."
      },
      {
        title: "Day-visit planning",
        description:
          "Select attractions and organise them into a personal day-visit plan."
      },
      {
        title: "Driving-route previews",
        description:
          "Preview approximate driving routes between selected attractions to support trip planning."
      },
      {
        title: "Admin dashboard",
        description:
          "Access administrative functionality for managing attraction information and selected application content."
      },
      {
        title: "Attraction management",
        description:
          "Create, view, update and delete attraction information and manage associated content and images."
      }
    ],

    gallery: [
      {
        title: "Homepage & Attraction Discovery",
        description:
          "The main landing page introduces DayTrace Kegalle and helps visitors discover available local attractions.",
        image: `${import.meta.env.BASE_URL}images/DayTrace/daytrace-home.png`
      },
      {
        title: "Attraction Details",
        description:
          "Visitors can explore destination information, descriptions and image galleries.",
        image: `${import.meta.env.BASE_URL}images/DayTrace/daytrace-attractions.png`
      },
      {
        title: "Interactive Map & Route Preview",
        description:
          "The map presents attraction locations and approximate driving routes to support trip planning.",
        image: `${import.meta.env.BASE_URL}images/DayTrace/daytrace-map.png`
      },
      {
        title: "Day-Visit Planner",
        description:
          "Visitors can select attractions and organise their own day-visit plans.",
        image: `${import.meta.env.BASE_URL}images/DayTrace/daytrace-planner.png`
      },
      {
        title: "Admin Dashboard",
        description:
          "The administrative interface provides access to attraction and application content management.",
        image: `${import.meta.env.BASE_URL}images/DayTrace/daytrace-admin.png`
      },
      {
        title: "Mobile Navigation",
        description:
          "A view of the application interface on a mobile screen.",
        image: `${import.meta.env.BASE_URL}images/DayTrace/daytrace-mobile.png`
      }
    ],

    designDecisions: [
      {
        title: "Location-focused discovery",
        description:
          "The application focuses on attractions within approximately 25 km of the Kegalle area, keeping the initial experience centred on a defined local destination."
      },
      {
        title: "Map-supported exploration",
        description:
          "An interactive map complements attraction information and helps visitors understand the geographical locations of destinations."
      },
      {
        title: "Discovery and planning in one place",
        description:
          "Favourites and day-visit planning connect attraction discovery with the process of organising a visit."
      },
      {
        title: "Visitor-controlled planning",
        description:
          "Visitors select attractions and arrange their own day plans instead of relying on automatic itinerary optimisation."
      },
      {
        title: "Separate administrative functionality",
        description:
          "An admin area provides dedicated interfaces for managing attraction information and related application content."
      }
    ],

    techStack: [
      {
        category: "Frontend",
        technologies: "React.js, Vite and Tailwind CSS"
      },
      {
        category: "Backend",
        technologies: "Node.js and Express.js"
      },
      {
        category: "Database",
        technologies: "MongoDB Atlas"
      },
      {
        category: "Object Data Modelling",
        technologies: "Mongoose"
      },
      {
        category: "Maps",
        technologies: "Leaflet and OpenStreetMap"
      },
      {
        category: "Version Control",
        technologies: "Git and GitHub"
      }
    ],

    testing: {
      title: "Manual Testing",
      description:
        "Manual testing was performed to verify the implemented application features. The final project report records 22 test cases, with all 22 passing.",
      total: 22,
      passed: 22,
      result: "All recorded manual test cases passed."
    },

    highlights: [
      "Individually developed full-stack web application",
      "Three potential-user interviews",
      "Four peer stakeholders involved in requirements identification and validation",
      "SRS peer assessment and final SRS submission",
      "Attraction discovery, search and filtering",
      "Interactive map and approximate driving-route previews",
      "Favourites and day-visit planning",
      "Admin dashboard and attraction management",
      "22 manual test cases passed",
      "Final report, presentation slides, project video and viva completed"
    ],

    limitations: [
      "The initial application dataset contains a limited collection of local attractions and can be expanded.",
      "Favourites and day-planning selections are browser-side features rather than permanently stored personal tourist accounts.",
      "Visitors arrange their own attraction order; the application does not automatically optimise itineraries.",
      "The route feature provides approximate driving-route previews, not live navigation.",
      "Booking and payment functionality are outside the project scope.",
      "The recorded 22 manual test cases do not represent a complete formal usability, security, performance or cross-browser evaluation."
    ],

    learnings: [
      "Conducting potential-user interviews helped me understand the importance of identifying actual user needs before defining system requirements.",
      "Stakeholder involvement and peer assessment helped strengthen the requirements analysis and SRS documentation.",
      "Developing the application individually strengthened my ability to manage the full software development process, from requirements and system design to implementation and testing.",
      "Integrating frontend, backend and database layers improved my understanding of full-stack application development.",
      "Working with map services introduced practical challenges in presenting location-based information and route previews.",
      "Documenting and presenting the completed system strengthened my technical communication and project presentation skills."
    ],

    nextSteps: [
      "Expand the collection of tourist attractions and destination information.",
      "Further improve the day-visit planning experience based on additional user feedback.",
      "Explore persistent user accounts and saved personal plans.",
      "Improve responsive layouts and accessibility.",
      "Explore additional map and route-related improvements."
    ],

    links: {
      github: "https://github.com/Sadeeka2004/DayTrace-Kegalle"
    }
  },

  freshbite: {
    slug: "freshbite",
    number: "03",
    name: "FreshBite Café",
    category: "Website Design & Frontend Development",
    tagline: "A welcoming digital experience for a modern café.",
    summary:
      "A self-initiated café website concept designed and developed to present a café brand through an engaging, multi-section landing page.",

    role: "Web Designer & Developer · Individual project",
    contribution: "I independently developed the café website concept, organised the page content, created the visual layout and styling, and implemented the frontend using HTML, CSS and JavaScript.",
    platform: "Website",
    tools: "HTML, CSS and JavaScript",
    projectType: "Self-Initiated Concept Project",

    heroImage: `${import.meta.env.BASE_URL}images/FreshBite/freshbite-cover.png`,

    overview:
      "FreshBite Café is a self-initiated website concept created to practise and explore my interest in web design and frontend development. The project focuses on presenting a café through a visually engaging landing page, with clearly organised content and straightforward navigation. I independently designed and developed the website using HTML, CSS and JavaScript.",

    challenge:
      "Create an attractive and organised online presence for a café concept, bringing together its story, menu, atmosphere, gallery and contact information in one cohesive website experience.",

    goal:
      "To build a visually appealing café landing page that communicates the brand concept, presents important information clearly and allows visitors to navigate between the main sections easily.",

    audience:
      "People interested in discovering a café, exploring its menu, getting a feel for its atmosphere and finding contact or location information.",

    approach: [
      {
        title: "01. Concept & Planning",
        description:
          "Established the FreshBite Café concept and identified the main information visitors should be able to explore."
      },
      {
        title: "02. Website Structure",
        description:
          "Organised the landing page into clear sections: Our Story, Menu, Experience, Gallery and Find a Table."
      },
      {
        title: "03. Frontend Development",
        description:
          "Built the website structure with HTML, styled the visual presentation using CSS and used JavaScript for frontend interactions."
      },
      {
        title: "04. Visual Refinement",
        description:
          "Refined the page layout, content presentation and navigation to create a consistent and polished website experience."
      }
    ],

    features: [
      {
        title: "Our Story",
        description:
          "Introduces the café concept and communicates its identity through a dedicated story section."
      },
      {
        title: "Menu",
        description:
          "Provides visitors with a dedicated space to explore the café's food and beverage offerings."
      },
      {
        title: "Experience",
        description:
          "Presents the atmosphere and overall experience associated with the café concept."
      },
      {
        title: "Gallery",
        description:
          "Uses visual content to showcase the café concept and create a more engaging presentation."
      },
      {
        title: "Find a Table",
        description:
          "Directs visitors to the contact section where they can find relevant café information."
      },
      {
        title: "Section Navigation",
        description:
          "Provides navigation links to the main sections of the landing page for convenient browsing."
      }
    ],

    gallery: [
      {
        title: "Homepage & Brand Introduction",
        image: `${import.meta.env.BASE_URL}images/FreshBite/freshbite-home.png`,
        description:
          "The landing page introduces the FreshBite Café concept through its main visual identity, hero content and navigation."
      },
      {
        title: "Menu Section",
        image: `${import.meta.env.BASE_URL}images/FreshBite/freshbite-menu.png`,
        description:
          "A dedicated menu section presenting the café's food and beverage offerings."
      },
      {
        title: "The Café Experience",
        image: `${import.meta.env.BASE_URL}images/FreshBite/freshbite-experience.png`,
        description:
          "A visual section communicating the atmosphere and experience associated with the café."
      },
      {
        title: "Gallery",
        image: `${import.meta.env.BASE_URL}images/FreshBite/freshbite-gallery.png`,
        description:
          "A visual collection that helps visitors explore the café concept."
      },
      {
        title: "Find a Table & Contact",
        image: `${import.meta.env.BASE_URL}images/FreshBite/freshbite-contact.png`,
        description:
          "The contact section provides visitors with a place to find relevant café information."
      }
    ],

    highlights: [
      "Independently designed and developed from concept to implementation.",
      "Organised five main content sections within one landing page.",
      "Combined HTML, CSS and JavaScript in a practical website project.",
      "Created a dedicated visual presentation for a café brand concept.",
      "Published the completed website using GitHub Pages."
    ],

    limitations: [
      "This is a self-initiated concept project rather than a commissioned client website.",
      "The project focuses on frontend presentation and does not include a backend reservation system.",
      "No formal user research or usability testing was conducted."
    ],

    learnings: [
      "Improved my ability to structure a multi-section landing page.",
      "Practised combining HTML, CSS and JavaScript in a complete website.",
      "Developed a better understanding of visual consistency and content organisation.",
      "Gained practical experience taking a personal website concept from idea to a published result."
    ],

    nextSteps: [
      "Further refine the website for different screen sizes and devices.",
      "Review accessibility, navigation and overall usability.",
      "Explore the possibility of adding a functional reservation experience in a future version."
    ],

    links: {
      live: "https://sadeeka2004.github.io/freshbite-cafe/"
    }
  }
};

export default caseStudies;
