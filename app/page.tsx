const services = [
  {
    number: "01",
    title: "Website development",
    description:
      "Professional websites that give your business a credible online presence and make it easier for customers to understand what you offer.",
    tags: ["Business websites", "Landing pages", "Multi-page websites"],
  },
  {
    number: "02",
    title: "Frontend development",
    description:
      "Modern, responsive interfaces built with attention to structure, usability and the details that make a digital experience feel right.",
    tags: ["React", "Next.js", "Responsive interfaces"],
  },
  {
    number: "03",
    title: "Website improvements",
    description:
      "Make an existing website more useful with layout improvements, responsive fixes, interface refinements and frontend updates.",
    tags: ["Redesigns", "UI improvements", "Bug fixes"],
  },
];

const projects = [
  {
    number: "01",
    category: "Business website · Concept",
    title: "The independent professional",
    description:
      "A considered digital home for a consultant or professional service business.",
    className: "projectVisualOne",
    label: "Professional presence",
  },
  {
    number: "02",
    category: "E-commerce · Concept",
    title: "A modern fashion storefront",
    description:
      "A product-led shopping experience with an editorial approach to presentation.",
    className: "projectVisualTwo",
    label: "Commerce experience",
  },
  {
    number: "03",
    category: "SaaS · Concept",
    title: "A clearer way to work",
    description:
      "A focused product landing page designed to communicate value without the clutter.",
    className: "projectVisualThree",
    label: "Digital product",
  },
];

const process = [
  {
    number: "01",
    title: "Understand",
    description:
      "We discuss your business, audience, goals and the problem your website needs to solve.",
  },
  {
    number: "02",
    title: "Plan & build",
    description:
      "I shape the structure and build the experience around your requirements and agreed scope.",
  },
  {
    number: "03",
    title: "Refine & deliver",
    description:
      "We review the result, make agreed refinements and prepare the website for handover.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="siteHeader">
        <div className="headerInner">
          <a className="wordmark" href="#home" aria-label="Okpe.dev home">
            okpe<span>.</span>dev
          </a>

          <nav className="desktopNav" aria-label="Main navigation">
            <a href="#services">Services</a>
            <a href="#work">Selected work</a>
            <a href="#about">About</a>
            <a className="navContact" href="#contact">
              Let&apos;s talk <span aria-hidden="true">↗</span>
            </a>
          </nav>

          <details className="mobileNav">
            <summary aria-label="Open navigation menu">
              <span></span>
              <span></span>
            </summary>
            <nav aria-label="Mobile navigation">
              <a href="#services">Services</a>
              <a href="#work">Selected work</a>
              <a href="#about">About</a>
              <a href="#contact">Contact ↗</a>
            </nav>
          </details>
        </div>
      </header>

      <section className="hero sectionWrap" id="home">
        <div className="heroTopline">
          <span className="eyebrow">
            INDEPENDENT DIGITAL SERVICES & PRODUCTS
          </span>
          <span className="availability">
            <span className="availabilityDot"></span>
            Open to select projects
          </span>
        </div>

        <div className="heroContent">
          <h1>
            Modern websites.
            <br />
            <span>Thoughtful</span> digital
            <br />
            experiences.
          </h1>

          <div className="heroBottom">
            <p className="heroDescription">
              I help businesses, founders and independent professionals build
              modern websites that communicate clearly, work beautifully and
              make their online presence count.
            </p>

            <div className="heroActions">
              <a className="button buttonDark" href="#contact">
                Start a project <span aria-hidden="true">↗</span>
              </a>
              <a className="textLink" href="#work">
                Explore selected work <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>

        <div className="heroIndex">
          <span>DESIGN-MINDED DEVELOPMENT</span>
          <span>WORKING WORLDWIDE · BASED IN NIGERIA</span>
        </div>
      </section>

      <section className="introBand">
        <div className="sectionWrap introInner">
          <span className="eyebrow">A GOOD WEBSITE DOES MORE</span>
          <p>
            Your website should do more than look the part. It should make your
            business easier to understand, easier to trust and easier to choose.
          </p>
        </div>
      </section>

      <section className="sectionWrap servicesSection" id="services">
        <div className="sectionHeading">
          <div>
            <span className="eyebrow">WHAT I DO</span>
            <h2>Useful digital work.<br />Built with intention.</h2>
          </div>
          <p>
            Practical development services for people and businesses that want
            to make a stronger impression online.
          </p>
        </div>

        <div className="serviceList">
          {services.map((service) => (
            <article className="serviceItem" key={service.number}>
              <span className="serviceNumber">{service.number}</span>
              <div className="serviceMain">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="tagList">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
              <a
                className="roundArrow"
                href="#contact"
                aria-label={`Enquire about ${service.title}`}
              >
                ↗
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="workSection" id="work">
        <div className="sectionWrap">
          <div className="sectionHeading workHeading">
            <div>
              <span className="eyebrow">SELECTED DIRECTIONS</span>
              <h2>Ideas made<br />into experiences.</h2>
            </div>
            <p>
              A look at the kinds of digital experiences I am developing.
              These initial portfolio pieces are clearly presented as concepts.
            </p>
          </div>

          <div className="projectGrid">
            {projects.map((project) => (
              <article className="projectCard" key={project.number}>
                <div className={`projectVisual ${project.className}`}>
                  <div className="visualTop">
                    <span>OKPE.DEV / {project.number}</span>
                    <span>CONCEPT STUDY</span>
                  </div>
                  <div className="visualCenter">
                    <span className="visualLabel">{project.label}</span>
                    <span className="visualMark">
                      {project.number === "01" ? "Form & function." :
                       project.number === "02" ? "Made to move." :
                       "Less, but better."}
                    </span>
                  </div>
                  <div className="visualBottom">
                    <span>Digital experience</span>
                    <span>↗</span>
                  </div>
                </div>
                <div className="projectInfo">
                  <div>
                    <span className="projectCategory">{project.category}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <span className="projectNumber">{project.number}</span>
                </div>
              </article>
            ))}
          </div>
          <p className="workNote">
            Portfolio concepts — presented to demonstrate design and
            development direction, not as commissioned client projects.
          </p>
        </div>
      </section>

      <section className="sectionWrap processSection">
        <div className="sectionHeading">
          <div>
            <span className="eyebrow">HOW IT WORKS</span>
            <h2>Clear thinking.<br />A straightforward process.</h2>
          </div>
          <p>
            Good collaboration starts with understanding what matters, agreeing
            on the work and keeping communication clear.
          </p>
        </div>

        <div className="processGrid">
          {process.map((step) => (
            <article className="processCard" key={step.number}>
              <span className="processNumber">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="aboutSection" id="about">
  <div className="sectionWrap aboutInner">
    <div className="aboutIntro">
      <span className="eyebrow">MEET THE FOUNDER</span>
      <h2>
        Hello, I&apos;m Etchie.
        <br />
        I build for the web.
      </h2>
      <p className="aboutLocation">
        Independent developer · Based in Nigeria · Working worldwide
      </p>
    </div>

    <div className="aboutCopy">
      <p>
        I&apos;m an independent web developer and the founder of Okpe.dev.
      </p>

      <p>
        I build modern, responsive websites and digital experiences using
        HTML, CSS, JavaScript, React and Next.js. I enjoy turning ideas
        into practical, well-crafted experiences that help businesses
        communicate clearly and establish a stronger online presence.
      </p>

      <p>
        Okpe.dev is an independent practice, which means you work directly
        with me throughout your project — from the first conversation
        to the finished website.
      </p>

      <div className="aboutToolkit">
        <span className="aboutLabel">MY CORE TECHNOLOGIES</span>
        <div className="aboutTags">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Next.js</span>
        </div>
      </div>

      <div className="aboutFocus">
        <span className="aboutLabel">WHAT I FOCUS ON</span>
        <p>
          Business websites · Landing pages · Frontend interfaces ·
          Responsive web experiences
        </p>
      </div>

      <a className="textLink" href="#contact">
        Tell me what you are building <span aria-hidden="true">↗</span>
      </a>
    </div>
  </div>
</section>

      <section className="contactSection sectionWrap" id="contact">
        <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
        <div className="contactContent">
          <h2>
            Let&apos;s make
            <br />
            something <span>useful.</span>
          </h2>
          <div className="contactAside">
            <p>
              Have a website idea, need a frontend developer or want to improve
              an existing website? Share a little about it.
            </p>
            <a
              className="button buttonDark"
              href="mailto:hello@okpe.dev?subject=Project%20enquiry"
            >
              Email about a project <span aria-hidden="true">↗</span>
            </a>
            <span className="contactNote">
              Please replace this email address with your working business
              email before publishing.
            </span>
          </div>
        </div>
      </section>

      <footer className="siteFooter">
        <div className="sectionWrap">
          <div className="footerTop">
            <a className="wordmark footerWordmark" href="#home">
              okpe<span>.</span>dev
            </a>
            <p>Independent digital services & products.<br />Building for a connected world.</p>
            <a className="backTop" href="#home">
              Back to top ↑
            </a>
          </div>
          <div className="footerBottom">
            <span>© 2027 Okpe.dev</span>
            <span>Thoughtfully built. Independently operated.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}


