export default function Home() {
  const portfolioMarkup = `

<div class="container">

<!-- NAVIGATION -->

<header class="top-nav">

    <div class="logo">
        SUDIPTA<span>.</span>
    </div>

    <nav class="nav-links">
        <a href="#about">About Me</a>
        <a href="#skills">Technical Skills</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#journey">My Journey</a>
        <a href="#contact">Contact</a>
    </nav>

</header>


<!-- HERO -->

<div class="hero">

    <div class="hero-main">

        <div class="eyebrow">
            HELLO, WELCOME TO MY PORTFOLIO
        </div>

        <h1>
            Turning curiosity into
            <span class="gradient">
                practical technology.
            </span>
        </h1>

        <p>
            I'm Sudipta Mishra, a Computer Science and
            Data Science student passionate about technology,
            programming, software development and problem
            solving. I enjoy exploring new technologies,
            building applications and transforming ideas
            into practical solutions.
        </p>

        <div class="buttons">

            <a href="#projects" class="btn">
                Explore My Projects ↗
            </a>

            <a href="#contact" class="btn btn-outline">
                Get In Touch
            </a>

        </div>

    </div>


    <!-- PHOTO WITHOUT RECTANGULAR CARD -->

    <div class="profile-card">

        <img
            src="/profile.jpg"
            alt="Sudipta Mishra"
            class="profile-photo"
        >

        <h2>Sudipta Mishra</h2>

        <p>
            B.E. / B.Tech Student
            <br>
            Computer Science & Data Science
            <br>
            Expected Graduation: 2029
        </p>

        <div class="tags">
            <span>Java</span>
            <span>Web Development</span>
            <span>Data Science</span>
            <span>Cybersecurity</span>
        </div>

    </div>

</div>

<!-- ABOUT ME -->

<section id="about">

    <div class="section-heading">
        <div class="eyebrow">01 / PROFILE</div>
        <h2>About Me</h2>
        <p>Get to know me beyond the code.</p>
    </div>

    <div class="about-grid">

        <div class="card about-text">

            <p>
                I'm Sudipta Mishra, a Computer Science and
                Data Science student with a strong interest
                in programming, software development and
                emerging technologies.
            </p>

            <p>
                I enjoy understanding how technology works
                and using programming to develop practical
                solutions. My interests include Java
                development, cybersecurity, data science,
                web development and problem solving.
            </p>

            <p>
                I believe in learning through implementation.
                I enjoy working on projects, experimenting
                with tools, debugging applications and
                continuously improving my technical knowledge.
            </p>

            <p>
                My goal is to become a skilled software
                developer, gain industry experience and
                build meaningful technology projects.
            </p>

        </div>

        <div class="card">

            <div class="eyebrow">AREAS OF INTEREST</div>

            <div class="focus-list">

                <div class="focus-item">
                    <strong>Software Development</strong>
                    <span>Applications</span>
                </div>

                <div class="focus-item">
                    <strong>Data Science</strong>
                    <span>Data & Analytics</span>
                </div>

                <div class="focus-item">
                    <strong>Cybersecurity</strong>
                    <span>Digital Safety</span>
                </div>

                <div class="focus-item">
                    <strong>Web Development</strong>
                    <span>Frontend & Backend</span>
                </div>

                <div class="focus-item">
                    <strong>Problem Solving</strong>
                    <span>Programming Logic</span>
                </div>

            </div>

        </div>

    </div>

</section>


<!-- TECHNICAL SKILLS -->

<section id="skills">

    <div class="section-heading">
        <div class="eyebrow">02 / TECHNOLOGY STACK</div>
        <h2>Technical Skills</h2>
        <p>Technologies and tools I have explored.</p>
    </div>

    <div class="skill-grid">

        <div class="card skill-card">

            <div class="skill-icon">J</div>

            <h3>Programming Languages</h3>

            <p>
                Programming fundamentals, object-oriented
                concepts and logical problem solving.
            </p>

            <div class="tags">
                <span>Java</span>
                <span>C Programming</span>
                <span>Python - Learning</span>
                <span>OOP</span>
                <span>Recursion</span>
            </div>

        </div>


        <div class="card skill-card">

            <div class="skill-icon">⌘</div>

            <h3>Frontend Development</h3>

            <p>
                Creating structured website layouts
                and interactive user interfaces.
            </p>

            <div class="tags">
                <span>HTML5</span>
                <span>CSS3</span>
                <span>JavaScript</span>
                <span>DOM</span>
                <span>Responsive Design</span>
            </div>

        </div>


        <div class="card skill-card">

            <div class="skill-icon">⚙</div>

            <h3>Backend Development</h3>

            <p>
                Working with server-side logic,
                application integration and file handling.
            </p>

            <div class="tags">
                <span>Java HTTP Server</span>
                <span>Python Flask</span>
                <span>CSV Handling</span>
            </div>

        </div>


        <div class="card skill-card">

            <div class="skill-icon">⑂</div>

            <h3>Version Control</h3>

            <p>
                Learning collaborative programming
                and source-code management.
            </p>

            <div class="tags">
                <span>Git</span>
                <span>GitHub</span>
                <span>Repositories</span>
                <span>Branches</span>
                <span>Commits</span>
            </div>

        </div>


        <div class="card skill-card">

            <div class="skill-icon">▤</div>

            <h3>Computer Science Fundamentals</h3>

            <p>
                Academic knowledge and programming
                practice across core CS subjects.
            </p>

            <div class="tags">
                <span>Data Structures</span>
                <span>Operating Systems</span>
                <span>Computer Organization</span>
                <span>Problem Solving</span>
            </div>

        </div>


        <div class="card skill-card">

            <div class="skill-icon">◈</div>

            <h3>Development Tools</h3>

            <p>
                Tools and additional skills supporting
                project development.
            </p>

            <div class="tags">
                <span>VS Code</span>
                <span>PowerShell</span>
                <span>MS Excel - Basic</span>
                <span>Documentation</span>
            </div>

        </div>

    </div>

</section>


<!-- PROJECTS -->

<section id="projects">

    <div class="section-heading">
        <div class="eyebrow">03 / PRACTICAL EXPERIENCE</div>
        <h2>Featured Projects</h2>
        <p>Ideas transformed into practical applications.</p>
    </div>

    <div class="project-grid">

        <div class="card project-card">

            <div class="project-type">
                CYBERSECURITY / COMMUNITY PROJECT
            </div>

            <span class="project-status">In Progress</span>

            <h3>PhishGuard</h3>

            <p>
                A cybersecurity awareness and phishing
                education platform designed to help users
                recognise suspicious digital activities
                and understand online threats.
            </p>

            <ul>
                <li>Scammer's Desk interactive module.</li>
                <li>Victim Trust Meter.</li>
                <li>Behind the Curtain.</li>
                <li>Campus Scam Scanner.</li>
                <li>Lessons, quizzes and assessments.</li>
            </ul>

            <div class="tags">
                <span>Python</span>
                <span>Flask</span>
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
            </div>

        </div>


        <div class="card project-card">

            <div class="project-type">
                JAVA TECHNOLOGY PROJECT
            </div>

            <span class="project-status">In Progress</span>

            <h3>PayNexa</h3>

            <p>
                Corporate Payroll and Employee Analytics
                System designed to organise employee
                information and provide a dashboard-based
                payroll management experience.
            </p>

            <ul>
                <li>Employee management.</li>
                <li>Payroll dashboard.</li>
                <li>Java backend logic.</li>
                <li>CSV-based data storage.</li>
                <li>Frontend and backend integration.</li>
            </ul>

            <div class="tags">
                <span>Java</span>
                <span>OOP</span>
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
            </div>

        </div>


        <div class="card project-card">

            <div class="project-type">
                PROGRAMMING PRACTICE
            </div>

            <span class="project-status">Ongoing</span>

            <h3>Programming & Data Structures</h3>

            <p>
                Academic programming exercises focused
                on improving logical thinking and
                understanding programming concepts.
            </p>

            <ul>
                <li>Stack implementation.</li>
                <li>Recursive programming.</li>
                <li>Array operations.</li>
                <li>Java and C exercises.</li>
                <li>Debugging and testing.</li>
            </ul>

            <div class="tags">
                <span>Java</span>
                <span>C</span>
                <span>DSA</span>
            </div>

        </div>


        <div class="card project-card">

            <div class="project-type">
                VERSION CONTROL
            </div>

            <span class="project-status">Practice</span>

            <h3>Git & GitHub Workflow</h3>

            <p>
                Practical learning of version control
                and collaborative development workflows.
            </p>

            <ul>
                <li>Repository management.</li>
                <li>Branch creation and management.</li>
                <li>Git commits and remote repositories.</li>
                <li>Basic collaboration workflows.</li>
            </ul>

            <div class="tags">
                <span>Git</span>
                <span>GitHub</span>
                <span>PowerShell</span>
            </div>

        </div>

    </div>

</section>


<!-- EDUCATION -->

<section id="education">

    <div class="section-heading">
        <div class="eyebrow">04 / ACADEMICS</div>
        <h2>Education & Certifications</h2>
    </div>

    <div class="card education-card">

        <div class="eyebrow">UNDERGRADUATE EDUCATION</div>

        <h3>Bachelor of Engineering / Technology</h3>

        <p>
            Computer Science and Data Science
            <br>
            VTU-affiliated college
            <br>
            Expected Graduation: 2029
        </p>

        <div class="tags">
            <span>Computer Science</span>
            <span>Data Science</span>
            <span>Programming</span>
        </div>

    </div>

    <div class="card education-card">

        <div class="eyebrow">CERTIFICATION</div>

        <h3>NPTEL - Programming in Java</h3>

        <p>
            Elite Certificate
            <br>
            Score: 73/100
        </p>

        <div class="tags">
            <span>Java</span>
            <span>NPTEL</span>
            <span>Elite Certificate</span>
        </div>

    </div>

</section>


<!-- JOURNEY -->

<section id="journey">

    <div class="section-heading">
        <div class="eyebrow">05 / PERSONAL GROWTH</div>
        <h2>My Learning Journey</h2>
        <p>Every project is another step forward.</p>
    </div>

    <div class="card">

        <div class="timeline">

            <div class="timeline-item">

                <small>FOUNDATION</small>

                <h3>Computer Science & Data Science</h3>

                <p>
                    Building foundations in programming,
                    data structures, operating systems
                    and computer organisation.
                </p>

            </div>

            <div class="timeline-item">

                <small>PROGRAMMING</small>

                <h3>Java & Problem Solving</h3>

                <p>
                    Strengthening Java, object-oriented
                    programming, C programming and
                    logical problem solving.
                </p>

            </div>

            <div class="timeline-item">

                <small>PROJECT DEVELOPMENT</small>

                <h3>Learning Through Implementation</h3>

                <p>
                    Applying programming and web
                    development skills through PhishGuard
                    and PayNexa.
                </p>

            </div>

            <div class="timeline-item">

                <small>NEXT MILESTONE</small>

                <h3>Career & Technical Growth</h3>

                <p>
                    Becoming internship-ready, improving
                    Python and data science knowledge,
                    and developing more practical projects.
                </p>

            </div>

        </div>

    </div>

</section>


<!-- CONTACT -->

<section id="contact">

    <div class="card contact">

        <div>

            <div class="eyebrow">06 / LET'S CONNECT</div>

            <h2>Let's build something meaningful.</h2>

            <p>
                Interested in technology, collaboration,
                software development or discussing ideas?
                Feel free to connect.
            </p>

        </div>

        <div class="buttons">

            <a href="mailto:your.email@example.com"
               class="btn">
                Email Me ↗
            </a>

            <a href="https://github.com/"
               target="_blank"
               rel="noopener noreferrer"
               class="btn btn-outline">
                GitHub ↗
            </a>

            <a href="https://linkedin.com/"
               target="_blank"
               rel="noopener noreferrer"
               class="btn btn-outline">
                LinkedIn ↗
            </a>

        </div>

    </div>

</section>


<!-- FOOTER -->

<footer>

    © 2026 Sudipta Mishra.
    <br>
    Designed with curiosity, creativity and purpose.

</footer>

</div>

`;
  return <main dangerouslySetInnerHTML={{ __html: portfolioMarkup }} />;
}
