import SideMenu from "./SideMenu.jsx";
import campingPic from "./assets/photos/camping.png";
import musicPic from "./assets/photos/music.png";
import linuxPic from "./assets/photos/linux.png";
import { BsBarChartFill } from "react-icons/bs";

import {
  SiPython,
  SiR,
  SiPostgresql,
  SiLinux,
  SiJavascript,
  SiHtml5,
  SiDocker,
  SiMongodb,
  SiReact,
  SiGit,
  SiTailwindcss,
  SiCplusplus,
  SiGnubash,
  SiScikitlearn,
  SiPytorch,
  SiSnowflake,
  SiDatabricks,
  SiFastapi,
} from "react-icons/si";
import { Link } from "react-router-dom";
import { ArrowLeft, Linkedin, Github, Mail } from "lucide-react";

import PageBackground from "./PageBackground.jsx";
import aboutLight from "./assets/backgrounds/about-light.png";
import aboutDark from "./assets/backgrounds/about-dark.png";

export default function AboutPage({ theme, setTheme }) {
  return (
    <PageBackground theme={theme} lightImage={aboutLight} darkImage={aboutDark}>
      <div className="min-h-screen flex flex-col text-latte-text dark:text-mocha-text">
        {/* Hamburger + Sidebar */}
        <SideMenu setTheme={setTheme} />

        {/* Header */}
        <header className="relative py-10 z-10">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="inline-block text-5xl font-extrabold text-latte-mauve dark:text-mocha-mauve px-8 py-4 border-4 border-latte-mauve dark:border-mocha-mauve rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
              About Me
            </h1>
          </div>
        </header>
        {/* === Main content === */}
        <main className="flex-grow max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
          {/* === Blurb === */}
          <section className="border border-latte-surface2 dark:border-mocha-surface2 rounded-2xl p-6 bg-latte-surface0 dark:bg-mocha-surface0 shadow-md text-center">
            <h2 className="text-2xl font-semibold text-latte-mauve dark:text-mocha-mauve mb-3">
              Hey, I’m Aiden Kelly 👋
            </h2>
            <p className=" text-latte-subtext1 dark:text-mocha-subtext1 leading-relaxed">
              I'm a data scientist with a statistics degree from Cal Poly SLO, and I like working where technology, statistics, and real problems meet. Lately that means AI models (including running them on my own hardware), building technical projects, and using data to figure out what's actually going on.
              <br />
              <br />
              Good data keeps decisions grounded in reality instead of gut feelings. Getting real insight also means understanding the problem itself, which is one of my favorite things about statistics: it gives me a reason to dive into all kinds of new fields.
            </p>
          </section>

          {/* === Skills === */}
          <section className="border border-latte-surface2 dark:border-mocha-surface2 rounded-2xl p-6 bg-latte-surface0 dark:bg-mocha-surface0 shadow-md text-center">
            <h2 className="text-2xl font-semibold text-latte-mauve dark:text-mocha-mauve mb-3">
              Skills
            </h2>

            <div className="flex flex-wrap justify-center gap-6 text-latte-text dark:text-mocha-text">
              {/* Python */}
              <div className="flex flex-col items-center hover:scale-110 transition-transform duration-200">
                <SiPython className="w-10 h-10 text-[#3572A5]" />
                <span className="text-sm mt-2">Python</span>
              </div>

              {/* R */}
              <div className="flex flex-col items-center hover:scale-110 transition-transform duration-200">
                <SiR className="w-10 h-10 text-[#276DC3]" />
                <span className="text-sm mt-2">R</span>
              </div>

              {/* Postgres */}
              <div className="flex flex-col items-center hover:scale-110 transition-transform duration-200">
                <SiPostgresql className="w-10 h-10 text-[#336791]" />
                <span className="text-sm mt-2">Postgres</span>
              </div>

              {/* MongoDB */}
              <div className="flex flex-col items-center hover:scale-110 transition-transform duration-200">
                <SiMongodb className="w-10 h-10 text-[#4DB33D]" />
                <span className="text-sm mt-2">MongoDB</span>
              </div>

              {/* JavaScript */}
              <div className="flex flex-col items-center hover:scale-110 transition-transform duration-200">
                <SiJavascript className="w-10 h-10 text-[#F7DF1E]" />
                <span className="text-sm mt-2">JavaScript</span>
              </div>

              {/* HTML */}
              <div className="flex flex-col items-center hover:scale-110 transition-transform duration-200">
                <SiHtml5 className="w-10 h-10 text-[#E34F26]" />
                <span className="text-sm mt-2">HTML</span>
              </div>

              {/* React */}
              <div className="flex flex-col items-center hover:scale-110 transition-transform duration-200">
                <SiReact className="w-10 h-10 text-[#61DBFB]" />
                <span className="text-sm mt-2">React</span>
              </div>

              {/* Tailwind */}
              <div className="flex flex-col items-center hover:scale-110 transition-transform duration-200">
                <SiTailwindcss className="w-10 h-10 text-[#38BDF8]" />
                <span className="text-sm mt-2">Tailwind</span>
              </div>

              {/* Docker */}
              <div className="flex flex-col items-center hover:scale-110 transition-transform duration-200">
                <SiDocker className="w-10 h-10 text-[#2496ED]" />
                <span className="text-sm mt-2">Docker</span>
              </div>

              {/* C++ */}
              <div className="flex flex-col items-center hover:scale-110 transition-transform duration-200">
                <SiCplusplus className="w-10 h-10 text-[#659AD2]" />
                <span className="text-sm mt-2">C++</span>
              </div>

              {/* Bash */}
              <div className="flex flex-col items-center hover:scale-110 transition-transform duration-200">
                <SiGnubash className="w-10 h-10 text-[#4EAA25]" />
                <span className="text-sm mt-2">Bash</span>
              </div>

              {/* scikit-learn */}
              <div className="flex flex-col items-center hover:scale-110 transition-transform duration-200">
                <SiScikitlearn className="w-10 h-10 text-[#F7931E]" />
                <span className="text-sm mt-2">scikit-learn</span>
              </div>

              {/* PyTorch */}
              <div className="flex flex-col items-center hover:scale-110 transition-transform duration-200">
                <SiPytorch className="w-10 h-10 text-[#EE4C2C]" />
                <span className="text-sm mt-2">PyTorch</span>
              </div>

              {/* Snowflake */}
              <div className="flex flex-col items-center hover:scale-110 transition-transform duration-200">
                <SiSnowflake className="w-10 h-10 text-[#29B5E8]" />
                <span className="text-sm mt-2">Snowflake</span>
              </div>

              {/* Databricks */}
              <div className="flex flex-col items-center hover:scale-110 transition-transform duration-200">
                <SiDatabricks className="w-10 h-10 text-[#FF3621]" />
                <span className="text-sm mt-2">Databricks</span>
              </div>

              {/* FastAPI */}
              <div className="flex flex-col items-center hover:scale-110 transition-transform duration-200">
                <SiFastapi className="w-10 h-10 text-[#009688]" />
                <span className="text-sm mt-2">FastAPI</span>
              </div>

              {/* Power BI */}
              <div className="flex flex-col items-center hover:scale-110 transition-transform duration-200">
                <BsBarChartFill className="w-10 h-10 text-[#F2C811]" />
                <span className="text-sm mt-2">Power BI</span>
              </div>

              {/* Linux */}
              <div className="flex flex-col items-center hover:scale-110 transition-transform duration-200">
                <SiLinux className="w-10 h-10 text-[#EF4444]" />
                <span className="text-sm mt-2">Linux</span>
              </div>

              {/* Git */}
              <div className="flex flex-col items-center hover:scale-110 transition-transform duration-200">
                <SiGit className="w-10 h-10 text-[#F05033]" />
                <span className="text-sm mt-2">Git</span>
              </div>
            </div>
          </section>

          {/* === Interests === */}
          <section className="border border-latte-surface2 dark:border-mocha-surface2 rounded-2xl p-6 bg-latte-surface0 dark:bg-mocha-surface0 shadow-md text-center">
            <h2 className="text-2xl font-semibold text-latte-mauve dark:text-mocha-mauve mb-3">
              Interests
            </h2>
            <div className="text-latte-subtext1 dark:text-mocha-subtext1 leading-relaxed space-y-4 flow-root">
              <p>
              <img
                src={linuxPic}
                alt="Linux desktop"
                className="float-right ml-4 mb-2 w-48 h-auto rounded-xl shadow-md border border-latte-surface2 dark:border-mocha-surface2"
              />
              I've used Linux as my operating system for over 5 years, and it has taught me a ton about computers while letting me get creative with customization. It also got me hooked on open-source software and writing my own.
              </p>
              <p>
              That led me to self-hosting. My home server runs my media and a growing list of services, and it's where I try out new projects and local AI models.
              </p>
              <p>
              <img
                src={musicPic}
                alt="Music setup"
                className="float-left mr-4 mb-2 w-48 h-auto rounded-xl shadow-md border border-latte-surface2 dark:border-mocha-surface2"
              />
              Away from the terminal, I'm always listening to music. I got into it kind of late in life, but now I can't live without it: jazz, electronic, rap, alt rock, prog rock, and pop (check my Last.fm).
              </p>
              <p>
              <img
                src={campingPic}
                alt="Camping trip"
                className="float-right ml-4 mb-2 w-48 h-auto rounded-xl shadow-md border border-latte-surface2 dark:border-mocha-surface2"
              />
              I also love being out in nature and going camping. It's the best way I know to reset.
              </p>
            </div>
          </section>

          {/* === Contact Me === */}
          <section className="border border-latte-surface2 dark:border-mocha-surface2 rounded-2xl p-6 bg-latte-surface0 dark:bg-mocha-surface0 shadow-md text-center">
            <h2 className="text-2xl font-semibold text-latte-mauve dark:text-mocha-mauve mb-3">
              Contact Me
            </h2>
            <p className="text-latte-subtext1 dark:text-mocha-subtext1 mb-4">
              I’d love to connect! Whether it’s about stats, projects, or something
              you found interesting and wanna chat about, feel free to
              reach out.
            </p>
            <div className="flex justify-center gap-6 text-latte-mauve dark:text-mocha-mauve">
              <a
                href="https://www.linkedin.com/in/aidenkelly47/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-latte-blue dark:hover:text-mocha-blue transition"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="https://github.com/arrowboy47"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-latte-blue dark:hover:text-mocha-blue transition"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="mailto:aidenquinkelly@gmail.com"
                className="hover:text-latte-blue dark:hover:text-mocha-blue transition"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </section>
        </main>

        {/* === Footer === */}
        <footer className="border-t border-latte-surface2 dark:border-mocha-surface2 bg-latte-surface0 dark:bg-mocha-surface0 py-4 px-6 flex items-center justify-between text-sm text-latte-subtext1 dark:text-mocha-subtext1">
          <p>© {new Date().getFullYear()} Aiden Kelly. All Rights Reserved.</p>
          <div className="flex gap-4">
            <a
              href="https://www.linkedin.com/in/aidenkelly47/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-latte-mauve dark:hover:text-mocha-mauve transition"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://github.com/arrowboy47"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-latte-mauve dark:hover:text-mocha-mauve transition"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="mailto:aidenquinkelly@gmail.com"
              className="hover:text-latte-mauve dark:hover:text-mocha-mauve transition"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </footer>
      </div>
    </PageBackground>
  );
}
