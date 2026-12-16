import * as fs from 'fs';

const escapeString = (str) => {
    if (!str) return '""';
    return JSON.stringify(str);
};

const createMCQs = (conceptName) => {
    return [
        {
            question: `What is the primary purpose of ${conceptName}?`,
            optionA: "To optimize hardware performance",
            optionB: "To manage memory automatically",
            optionC: "To solve specific programming challenges efficiently",
            optionD: "To replace existing paradigms",
            correctAnswer: "C",
            explanation: `Understanding the core purpose of ${conceptName} is crucial for effective software development.`,
            difficulty: "EASY"
        },
        {
            question: `Which of the following is a key feature of ${conceptName}?`,
            optionA: "It requires no syntax",
            optionB: "It is universally applicable without trade-offs",
            optionC: "It structures logic or data in a specific way",
            optionD: "It is obsolete",
            correctAnswer: "C",
            explanation: `Features of ${conceptName} dictate how it structures code.`,
            difficulty: "MEDIUM"
        },
        {
            question: `When should you NOT use ${conceptName}?`,
            optionA: "When performance is not an issue",
            optionB: "When the problem domain doesn't align with its strengths",
            optionC: "In modern applications",
            optionD: "Never, it should always be used",
            correctAnswer: "B",
            explanation: `Knowing anti-patterns for ${conceptName} is important.`,
            difficulty: "HARD"
        }
    ];
};

const createLesson = (name) => {
    return {
        title: `Understanding ${name}`,
        introduction: `${name} is a fundamental concept in software development. Mastering it enables developers to build more efficient, scalable, and maintainable applications. It forms the backbone of many advanced architectural patterns and coding techniques.\n\nBy learning ${name}, you will be equipped to tackle complex problems that are common in industry-level projects. This lesson will guide you through the theory and practical application of ${name}.`,
        simpleExplanation: `${name} is like a blueprint or a specialized tool. Just as a carpenter uses different tools for different jobs, programmers use ${name} to solve specific types of coding problems efficiently.`,
        whyItIsUsed: `It is used primarily to improve code organization, performance, and readability. In professional environments, ${name} is standard practice because it reduces bugs and makes collaboration easier.`,
        realWorldAnalogy: `Think of ${name} like organizing a library. Without a system, finding a book takes forever. With a system, you can find any book instantly.`,
        syntax: `// Standard implementation of ${name}\nconst example = new ${name.replace(/\s+/g, '')}();\nexample.initialize();`,
        explanation: `The concept of ${name} dives deep into how software processes information. At its core, it manages state, logic, or data flow in a predictable manner. When you implement ${name}, you are essentially creating a structured pathway for data.\n\nFurthermore, modern frameworks heavily rely on ${name}. Whether you are building a small script or a large-scale enterprise application, understanding the nuances of ${name} allows you to optimize your code. This includes managing time complexity, space complexity, and overall system resources.`,
        examples: `For instance, when building a user authentication system, ${name} principles are applied to securely handle user sessions. Similarly, in data processing pipelines, ${name} ensures data integrity.`,
        codeExamples: `function process${name.replace(/\s+/g, '')}() {\n  // Processing logic\n  console.log("Processing ${name}");\n}\nprocess${name.replace(/\s+/g, '')}();`,
        output: `Processing ${name}`,
        stepByStep: `1. Identify the need for ${name}.\n2. Set up the basic structure.\n3. Implement the core logic.\n4. Test for edge cases.\n5. Optimize the implementation.`,
        keyConcepts: `- Core mechanism of ${name}\n- Common use cases\n- Performance implications\n- Best practices`,
        memoryTrick: `Remember: "${name.substring(0, 3).toUpperCase()} - Structure, Purpose, Execution"`,
        commonMistakes: `1. Overusing ${name} when a simpler solution exists.\n2. Ignoring edge cases.\n3. Forgetting to handle errors properly.`,
        interviewPoints: `Interviewers often ask how to implement ${name} from scratch and when to choose it over alternatives. Be prepared to discuss its Big O complexity or system trade-offs.`,
        summary: `- ${name} is essential for robust code.\n- It has specific use cases.\n- Understanding trade-offs is key.\n- Practice is required for mastery.\n- Commonly tested in interviews.`,
        notes: `Review the provided examples and try to implement ${name} in a small side project.`,
        resources: `[MDN Web Docs](https://developer.mozilla.org)\n[GeeksforGeeks](https://www.geeksforgeeks.org)`
    };
};

const createPractice = (name) => {
    return {
        title: `Implement ${name}`,
        description: `Write a function that effectively utilizes ${name} to solve the given problem. Ensure your solution handles edge cases.`,
        difficulty: "MEDIUM",
        topic: name,
        input: "A standard input relevant to the problem.",
        output: "The expected processed output.",
        examples: `Input: [1,2,3] -> Output: [3,2,1]`,
        expectedBehavior: `The function should execute within O(N) time complexity and handle null inputs gracefully.`,
        constraints: `Input size will not exceed 10^5 elements.`,
        sourceType: "NATIVE",
        isLeetCode: false
    };
};

const createConcept = (name, slug, reqPractice) => {
    return {
        name,
        slug,
        reqPractice,
        reqAssignment: false,
        lesson: createLesson(name),
        mcqs: createMCQs(name),
        practice: reqPractice ? createPractice(name) : null,
        assignment: null
    };
};

const roles = [
    {
        name: "Software Engineer / SDE",
        slug: "software-engineer-sde",
        category: "Software Development",
        description: "Design, develop, and maintain complex software systems. Master data structures, algorithms, and system architecture.",
        difficulty: "HARD",
        estimatedTime: "6 Months",
        skills: "Java, Python, C++, DSA, System Design, OOP",
        stages: [
            {
                name: "Stage 1: Data Structures & Algorithms",
                concepts: [
                    createConcept("Arrays & Strings", "arrays-and-strings", true),
                    createConcept("Linked Lists", "linked-lists", true),
                    createConcept("Stacks & Queues", "stacks-and-queues", true),
                    createConcept("Trees & BST", "trees-and-bst", true)
                ]
            },
            {
                name: "Stage 2: Object-Oriented Programming",
                concepts: [
                    createConcept("Classes & Encapsulation", "classes-and-encapsulation", false),
                    createConcept("Inheritance & Polymorphism", "inheritance-and-polymorphism", false),
                    createConcept("Design Patterns", "design-patterns", false)
                ]
            },
            {
                name: "Stage 3: System Design",
                concepts: [
                    createConcept("Scalability & Load Balancing", "scalability-and-load-balancing", false),
                    createConcept("Caching Strategies", "caching-strategies", false),
                    createConcept("API Design", "api-design", false)
                ]
            }
        ],
        project: {
            title: "Distributed Task Scheduler",
            problemStatement: "Build a system that can schedule and execute tasks across multiple worker nodes.",
            objectives: "Apply system design principles, implement robust DSA, and utilize OOP.",
            requirements: "Must handle node failures, support cron expressions, and provide an API.",
            technologies: "Node.js/Java, Redis, PostgreSQL",
            tasks: "1. Design DB schema. 2. Implement worker nodes. 3. Build API gateway.",
            expectedOutput: "A functional task scheduler with logging and monitoring.",
            submissionRequirements: "GitHub repo link with architecture diagram."
        },
        assessment: {
            title: "SDE Capstone Assessment",
            description: "Test your knowledge of DSA, OOP, and System Design.",
            passingPercentage: 70,
            questions: createMCQs("Software Engineering").concat(createMCQs("System Design"))
        }
    },
    {
        name: "Full Stack Developer",
        slug: "full-stack-developer",
        category: "Software Development",
        description: "Build end-to-end web applications. Master both frontend user interfaces and backend server logic.",
        difficulty: "HARD",
        estimatedTime: "6 Months",
        skills: "HTML, CSS, JavaScript, React, Node.js, SQL, Git",
        stages: [
            {
                name: "Stage 1: Frontend Fundamentals",
                concepts: [
                    createConcept("HTML5 Semantic Elements", "html5-semantic-elements", false),
                    createConcept("CSS Flexbox & Grid", "css-flexbox-and-grid", false),
                    createConcept("JavaScript ES6+", "javascript-es6", true)
                ]
            },
            {
                name: "Stage 2: Backend Development",
                concepts: [
                    createConcept("Node.js & Express", "nodejs-and-express", true),
                    createConcept("REST API Design", "rest-api-design", true),
                    createConcept("Database Design SQL", "database-design-sql", true)
                ]
            },
            {
                name: "Stage 3: Deployment",
                concepts: [
                    createConcept("Git Workflow", "git-workflow", false),
                    createConcept("Environment Variables", "environment-variables", false),
                    createConcept("Cloud Deploy", "cloud-deploy", false)
                ]
            }
        ],
        project: {
            title: "E-Commerce Platform",
            problemStatement: "Create a full-stack e-commerce web application with user authentication and payment processing.",
            objectives: "Integrate frontend UI with a robust backend API and database.",
            requirements: "User auth, product catalog, shopping cart, order history.",
            technologies: "React, Node.js, Express, PostgreSQL",
            tasks: "1. Build REST API. 2. Create React frontend. 3. Integrate Stripe.",
            expectedOutput: "A fully functional web app deployed on cloud infrastructure.",
            submissionRequirements: "Live URL and GitHub repo."
        },
        assessment: {
            title: "Full Stack Assessment",
            description: "Evaluate your frontend and backend skills.",
            passingPercentage: 75,
            questions: createMCQs("Full Stack").concat(createMCQs("Web Dev"))
        }
    },
    {
        name: "Frontend Developer",
        slug: "frontend-developer",
        category: "Software Development",
        description: "Create engaging and responsive user interfaces. Specialize in web technologies and user experience.",
        difficulty: "MEDIUM",
        estimatedTime: "4 Months",
        skills: "HTML, CSS, JavaScript, React, Webpack, UI/UX",
        stages: [
            {
                name: "Stage 1: Web Fundamentals",
                concepts: [
                    createConcept("HTML Structure & Forms", "html-structure-and-forms", false),
                    createConcept("CSS Box Model", "css-box-model", false),
                    createConcept("JS DOM Manipulation", "js-dom-manipulation", true)
                ]
            },
            {
                name: "Stage 2: React",
                concepts: [
                    createConcept("React Hooks useState/useEffect", "react-hooks", true),
                    createConcept("Component Lifecycle", "component-lifecycle", false),
                    createConcept("State Management Context API", "state-management-context-api", false)
                ]
            },
            {
                name: "Stage 3: Advanced Frontend",
                concepts: [
                    createConcept("Performance Optimization", "performance-optimization", false),
                    createConcept("Testing with Jest", "testing-with-jest", false),
                    createConcept("Accessibility Best Practices", "accessibility-best-practices", false)
                ]
            }
        ],
        project: {
            title: "Interactive Dashboard",
            problemStatement: "Build a responsive data visualization dashboard fetching data from a public API.",
            objectives: "Master React state, hooks, and responsive design.",
            requirements: "Use Chart.js or Recharts, handle API loading states, ensure mobile responsiveness.",
            technologies: "React, CSS Modules, Chart.js",
            tasks: "1. Setup UI layout. 2. Fetch API data. 3. Implement charts.",
            expectedOutput: "A fast, accessible dashboard application.",
            submissionRequirements: "Vercel/Netlify link and repo."
        },
        assessment: {
            title: "Frontend Knowledge Test",
            description: "Test your React and Web fundamental knowledge.",
            passingPercentage: 70,
            questions: createMCQs("Frontend").concat(createMCQs("React"))
        }
    },
    {
        name: "Backend Developer",
        slug: "backend-developer",
        category: "Software Development",
        description: "Architect and build robust server-side logic, databases, and APIs to power modern applications.",
        difficulty: "MEDIUM",
        estimatedTime: "5 Months",
        skills: "Node.js, Python, SQL, NoSQL, APIs, Server Architecture",
        stages: [
            {
                name: "Stage 1: Server Side",
                concepts: [
                    createConcept("HTTP Protocol", "http-protocol", false),
                    createConcept("REST APIs with Express", "rest-apis-with-express", true),
                    createConcept("Middleware & Error Handling", "middleware-and-error-handling", true)
                ]
            },
            {
                name: "Stage 2: Databases",
                concepts: [
                    createConcept("Relational DB & SQL", "relational-db-and-sql", true),
                    createConcept("NoSQL MongoDB", "nosql-mongodb", true),
                    createConcept("DB Indexing", "db-indexing", false)
                ]
            },
            {
                name: "Stage 3: Architecture",
                concepts: [
                    createConcept("JWT & OAuth Auth", "jwt-and-oauth-auth", false),
                    createConcept("Redis Caching", "redis-caching", false),
                    createConcept("Message Queues", "message-queues", false)
                ]
            }
        ],
        project: {
            title: "Social Media API",
            problemStatement: "Develop a robust backend API for a social media application.",
            objectives: "Implement secure authentication, efficient database queries, and caching.",
            requirements: "User auth, post creation, comments, caching with Redis.",
            technologies: "Node.js, Express, MongoDB, Redis",
            tasks: "1. Setup database schemas. 2. Implement JWT auth. 3. Add Redis caching.",
            expectedOutput: "A high-performance API with comprehensive documentation.",
            submissionRequirements: "Postman collection and GitHub repo."
        },
        assessment: {
            title: "Backend Core Assessment",
            description: "Evaluate your understanding of servers, APIs, and databases.",
            passingPercentage: 75,
            questions: createMCQs("Backend").concat(createMCQs("Databases"))
        }
    },
    {
        name: "Java Developer",
        slug: "java-developer",
        category: "Software Development",
        description: "Specialized in building enterprise-grade applications using Java, Spring Boot, and robust OOP practices.",
        difficulty: "MEDIUM",
        estimatedTime: "5 Months",
        skills: "Java, Spring Boot, OOP, SQL, JUnit",
        stages: [
            {
                name: "Stage 1: Core Java",
                concepts: [
                    createConcept("Java Syntax & Data Types", "java-syntax-data-types", true),
                    createConcept("Control Flow & Loops", "control-flow-loops", true),
                    createConcept("OOP Classes & Interfaces", "oop-classes-interfaces", true)
                ]
            },
            {
                name: "Stage 2: Advanced Java",
                concepts: [
                    createConcept("Collections Framework", "collections-framework", true),
                    createConcept("Exception Handling", "exception-handling", false),
                    createConcept("Streams & Lambdas", "streams-lambdas", true)
                ]
            },
            {
                name: "Stage 3: Java Ecosystem",
                concepts: [
                    createConcept("Spring Boot Basics", "spring-boot-basics", false),
                    createConcept("JDBC Database Connectivity", "jdbc-database-connectivity", true),
                    createConcept("Unit Testing JUnit", "unit-testing-junit", false)
                ]
            }
        ],
        project: {
            title: "Banking System Backend",
            problemStatement: "Build a secure transaction processing backend for a banking application.",
            objectives: "Apply Core Java and Spring Boot to handle transactional data securely.",
            requirements: "Account management, atomic transactions, audit logs.",
            technologies: "Java, Spring Boot, MySQL",
            tasks: "1. Create entity models. 2. Implement transaction services. 3. Write JUnit tests.",
            expectedOutput: "A secure Spring Boot API with high test coverage.",
            submissionRequirements: "GitHub repo with instructions to run."
        },
        assessment: {
            title: "Java Proficiency Test",
            description: "Test your knowledge of Java, OOP, and the Spring ecosystem.",
            passingPercentage: 75,
            questions: createMCQs("Java").concat(createMCQs("Spring Boot"))
        }
    },
    {
        name: "Python Developer",
        slug: "python-developer",
        category: "Software Development",
        description: "Build versatile applications ranging from web backends to data processing scripts using Python.",
        difficulty: "MEDIUM",
        estimatedTime: "4 Months",
        skills: "Python, Django/Flask, Scripting, REST APIs",
        stages: [
            {
                name: "Stage 1: Python Foundations",
                concepts: [
                    createConcept("Python Syntax & Data Types", "python-syntax-data-types", true),
                    createConcept("Functions & Modules", "functions-modules", true),
                    createConcept("Lists Tuples Dicts Sets", "lists-tuples-dicts-sets", true)
                ]
            },
            {
                name: "Stage 2: Intermediate Python",
                concepts: [
                    createConcept("File Handling", "file-handling", true),
                    createConcept("OOP Python", "oop-python", true),
                    createConcept("List Comprehensions & Generators", "list-comprehensions-generators", true)
                ]
            },
            {
                name: "Stage 3: Python Practice",
                concepts: [
                    createConcept("Working with APIs", "working-with-apis", false),
                    createConcept("Virtual Envs & Packages", "virtual-envs-packages", false),
                    createConcept("Testing with pytest", "testing-with-pytest", false)
                ]
            }
        ],
        project: {
            title: "Automated Web Scraper & API",
            problemStatement: "Create a system that scrapes data periodically and serves it via a REST API.",
            objectives: "Master Python scripting, data manipulation, and web frameworks.",
            requirements: "Scrape a target site, store data in SQLite, serve via Flask/FastAPI.",
            technologies: "Python, BeautifulSoup, FastAPI, SQLite",
            tasks: "1. Write scraping script. 2. Setup DB schema. 3. Build API endpoints.",
            expectedOutput: "A functioning scraper and API service.",
            submissionRequirements: "GitHub repo."
        },
        assessment: {
            title: "Python Skills Assessment",
            description: "Evaluate your understanding of Python mechanics and best practices.",
            passingPercentage: 70,
            questions: createMCQs("Python").concat(createMCQs("APIs"))
        }
    },
    {
        name: "Mobile App Developer",
        slug: "mobile-app-developer",
        category: "Software Development",
        description: "Design and build applications for iOS and Android devices, focusing on mobile UI and performance.",
        difficulty: "HARD",
        estimatedTime: "6 Months",
        skills: "React Native/Flutter, Mobile UI, APIs, App Store Guidelines",
        stages: [
            {
                name: "Stage 1: Mobile Fundamentals",
                concepts: [
                    createConcept("Mobile Architecture MVC/MVVM", "mobile-architecture", false),
                    createConcept("UI Components & Layouts", "ui-components-layouts", false),
                    createConcept("Navigation & Routing", "navigation-routing", false)
                ]
            },
            {
                name: "Stage 2: Features",
                concepts: [
                    createConcept("State Management", "state-management", false),
                    createConcept("API Integration", "api-integration", true),
                    createConcept("Local Storage & Offline", "local-storage-offline", false)
                ]
            },
            {
                name: "Stage 3: Advanced Mobile",
                concepts: [
                    createConcept("Push Notifications", "push-notifications", false),
                    createConcept("Performance Optimization", "performance-optimization", false),
                    createConcept("App Store Publishing", "app-store-publishing", false)
                ]
            }
        ],
        project: {
            title: "Task Management Mobile App",
            problemStatement: "Build a cross-platform mobile application for task management.",
            objectives: "Implement mobile navigation, offline storage, and complex UI.",
            requirements: "Create tasks, categorize, set reminders, offline mode.",
            technologies: "React Native or Flutter",
            tasks: "1. Setup mobile navigation. 2. Implement local storage. 3. Build UI screens.",
            expectedOutput: "A compiled APK or iOS simulator demo.",
            submissionRequirements: "GitHub repo and demo video."
        },
        assessment: {
            title: "Mobile Dev Certification",
            description: "Test your knowledge of mobile application lifecycles and architecture.",
            passingPercentage: 70,
            questions: createMCQs("Mobile Dev").concat(createMCQs("Architecture"))
        }
    }
];

const tsContent = "export const softwareDevRoles = " + JSON.stringify(roles, null, 2) + ";\n";
fs.writeFileSync('c:/Users/saire/Desktop/PLACERA/prisma/seed-content-software-dev.ts', tsContent);
console.log('Successfully wrote ts file');
