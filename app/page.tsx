import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="container mx-auto px-4 py-8 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Sidebar */}
          <aside className="w-full lg:w-1/3 lg:sticky lg:top-8 lg:h-fit">
            <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm p-6 space-y-6">
              {/* Profile Picture */}
              <div className="flex justify-center">
                <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-zinc-200 dark:border-zinc-800 shadow-lg">
        <Image
                    src="/headshot4.jpg"
                    alt="Profile picture"
                    width={160}
                    height={160}
                    className="w-full h-full object-cover object-center"
          priority
        />
                </div>
              </div>

              {/* Overview Section */}
              <section>
                <h2 className="text-xl font-semibold mb-3 text-foreground">Overview</h2>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                  Overview content will be added here...
                </p>
              </section>

              {/* About Me Section */}
              <section>
                <h2 className="text-xl font-semibold mb-3 text-foreground">About Me</h2>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                  About me content will be added here...
                </p>
              </section>

              {/* Contact Information Section */}
              <section>
                <h2 className="text-xl font-semibold mb-3 text-foreground">Contact</h2>
                <div className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <p className="flex items-start gap-2">
                    <span className="font-medium text-foreground">Email:</span>
                    <a href="mailto:Kimpopow36@gmail.com" className="hover:text-foreground transition-colors">Kimpopow36@gmail.com</a>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="font-medium text-foreground">Phone:</span>
                    <a href="tel:6784276945" className="hover:text-foreground transition-colors">(678) 427-6945</a>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="font-medium text-foreground">Location:</span>
                    <span>Chickamauga, GA 30707</span>
                  </p>
                  <div className="pt-2 space-y-1">
                    <a href="https://www.linkedin.com/in/kim-popow-92bab5241" target="_blank" rel="noopener noreferrer" className="block hover:text-foreground transition-colors">
                      LinkedIn
                    </a>
                    <a href="https://www.salesforce.com/trailblazer/kpopow" target="_blank" rel="noopener noreferrer" className="block hover:text-foreground transition-colors">
                      Salesforce Trailblazer
                    </a>
                  </div>
                </div>
              </section>
            </div>
          </aside>

          {/* Right Main Content */}
          <main className="w-full lg:w-2/3">
            <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm p-6 lg:p-8 space-y-8">
              {/* Experience Overview Section */}
              <section>
                <h1 className="text-3xl font-bold mb-4 text-foreground">Experience Overview</h1>
                <div className="prose prose-zinc dark:prose-invert max-w-none">
                  <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4">
                    Dynamic and results-oriented business professional with over 15 years of comprehensive experience in Customer Support, Project Management, and Business Analysis within technology-driven environments. Proven track record of enhancing operational efficiency through strategic project management and process improvement initiatives.
                  </p>
                  <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4">
                    Adept at leading cross-functional teams in high-pressure situations while fostering collaboration among stakeholders at all levels. Possess a strong technological aptitude, including extensive knowledge of SAP and Salesforce CRM. Recognized for exceptional analytical skills, data-driven decision-making, and a commitment to delivering high-quality service.
                  </p>
                  <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    Passionate about leveraging technology and innovation to drive business success and improve customer experiences. Solution-focused leader with a proven track record of delivering initiatives that align with business strategy. Hands-on leader focused on building strong self-sustaining teams.
          </p>
        </div>
              </section>

              {/* Projects Section */}
              <section>
                <h2 className="text-2xl font-semibold mb-6 text-foreground">Projects</h2>
                <div className="space-y-6">
                  {/* AI & Machine Learning Projects */}
                  <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-semibold mb-2 text-foreground">AI-Powered Job Recommendation System</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                      A FastAPI-based application that provides intelligent job recommendations by analyzing resumes and matching them with job listings. Features include web scraping of career pages, AI-powered analysis, personalized top 3 recommendations, and a modern responsive web UI. Fully dockerized for easy deployment.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded">Python</span>
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded">FastAPI</span>
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded">OpenAI</span>
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded">Docker</span>
                    </div>
                  </div>

                  <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-semibold mb-2 text-foreground">AI Note-Taking Application</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                      A full-stack Next.js application with AI-powered note-taking capabilities. Features include user authentication via Clerk, Prisma database integration, modern UI components with Radix UI, and TypeScript for type safety. Designed for seamless note management with real-time updates.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded">Next.js</span>
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded">TypeScript</span>
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded">Prisma</span>
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded">Clerk</span>
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded">Tailwind CSS</span>
                    </div>
                  </div>

                  <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-semibold mb-2 text-foreground">Multi-Agent AI Systems</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                      Two CrewAI-powered multi-agent systems for automated content generation: a newsletter creation system and a travel planning assistant. These projects demonstrate collaborative AI agents working together to accomplish complex tasks through defined roles, goals, and task orchestration.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded">Python</span>
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded">CrewAI</span>
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded">Multi-Agent Systems</span>
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded">OpenAI</span>
                    </div>
                  </div>

                  {/* Game Development Projects */}
                  <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-semibold mb-2 text-foreground">Ancient Aliens - Adventure Game</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                      A level-based adventure game built with Pygame featuring 10 progressively challenging levels set in ancient Greek ruins. Includes coin collection mechanics, moving obstacles, enemy AI with multiple movement patterns, parallax scrolling backgrounds, and immersive sound design. Players navigate through columns, temples, and pillars while avoiding enemies.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs rounded">Python</span>
                      <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs rounded">Pygame</span>
                      <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs rounded">Game Development</span>
                    </div>
                  </div>

                  <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-semibold mb-2 text-foreground">Futuristic Snake Game</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                      A modern take on the classic Snake game with futuristic theming and enhanced gameplay mechanics. Features include smooth controls, planet-themed food items, and polished game loop implementation using Pygame.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs rounded">Python</span>
                      <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs rounded">Pygame</span>
                    </div>
                  </div>

                  {/* Web Development Projects */}
                  <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-semibold mb-2 text-foreground">Paws & Whiskers - Pet Tribute Website</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                      A feature-rich pet photo gallery website with drag-and-drop upload functionality, AI-generated photo descriptions, category filtering, and a complete authentication system. Includes responsive design, local storage integration, and interactive modal displays for photo viewing.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs rounded">HTML</span>
                      <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs rounded">CSS</span>
                      <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs rounded">JavaScript</span>
                    </div>
                  </div>

                  <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-semibold mb-2 text-foreground">CyberCalc - Advanced Calculator</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                      A sophisticated calculator application with advanced features including memory operations, expression history, keyboard support, and a cyberpunk-themed modern UI. Supports complex mathematical operations with visual feedback and smooth animations.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs rounded">HTML</span>
                      <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs rounded">CSS</span>
                      <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs rounded">JavaScript</span>
                    </div>
                  </div>

                  <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-semibold mb-2 text-foreground">AI Bootcamp Marketing Website</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                      A professional marketing website for an AI bootcamp program featuring modern design, responsive layout, hero sections, and call-to-action elements. Built with semantic HTML and modern CSS techniques.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs rounded">HTML</span>
                      <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs rounded">CSS</span>
                      <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs rounded">JavaScript</span>
                    </div>
                  </div>

                  {/* Data Analysis Projects */}
                  <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-semibold mb-2 text-foreground">CSV Data Processing & HR Analytics</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                      A comprehensive Python toolkit for CSV file manipulation and HR data analysis. Includes utilities for combining multiple CSV files, organizing data, and creating professional HR analytics dashboards with visualizations for demographics, employee distribution, performance analysis, salary trends, and retention metrics.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 text-xs rounded">Python</span>
                      <span className="px-2 py-1 bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 text-xs rounded">Pandas</span>
                      <span className="px-2 py-1 bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 text-xs rounded">Matplotlib</span>
                      <span className="px-2 py-1 bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 text-xs rounded">Seaborn</span>
                      <span className="px-2 py-1 bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 text-xs rounded">Data Visualization</span>
                    </div>
                  </div>

                  {/* Browser Extension Projects */}
                  <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-semibold mb-2 text-foreground">Chrome Extension Boilerplate</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                      A production-ready Chrome Extension boilerplate built with React 18, Webpack 5, and TypeScript. Supports Manifest V3, includes hot module replacement, devtools integration, and provides a solid foundation for building Chrome extensions with modern development tools.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 text-xs rounded">React</span>
                      <span className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 text-xs rounded">TypeScript</span>
                      <span className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 text-xs rounded">Webpack</span>
                      <span className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 text-xs rounded">Chrome Extension</span>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
