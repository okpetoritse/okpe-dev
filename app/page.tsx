const projects = [
  {
    number: "01",
    name: "Northline Advisory",
    type: "Business website · In development",
    description:
      "A confident digital presence for an independent advisory practice, shaped around clarity, trust and a straightforward route to enquiry.",
    tags: ["Next.js", "React", "Responsive CSS"],
    visual: "northline",
    status: "IN DEVELOPMENT",
  },
  {
    number: "02",
    name: "Forme Objects",
    type: "Editorial commerce · Self-initiated concept",
    description:
      "An image-led storefront direction that gives products room to breathe and makes browsing feel considered rather than crowded.",
    tags: ["React", "CSS", "Commerce UI"],
    visual: "forme",
    status: "CONCEPT STUDY",
  },
  {
    number: "03",
    name: "Relay Workspace",
    type: "Product interface · Self-initiated concept",
    description:
      "A focused product experience exploring a clear value proposition, useful interface details and a calm dashboard language.",
    tags: ["Next.js", "React", "Interface design"],
    visual: "relay",
    status: "CONCEPT STUDY",
  },
];

const capabilities = [
  {
    number: "01",
    title: "Websites with a point of view",
    copy: "Purpose-built business websites and landing pages with clear messaging, strong visual hierarchy and a practical path to action.",
  },
  {
    number: "02",
    title: "Frontend that feels finished",
    copy: "Careful React and Next.js implementation, responsive layouts, considered states and the small interactions that make a product feel complete.",
  },
  {
    number: "03",
    title: "Refinement and ongoing care",
    copy: "Thoughtful redesigns, layout fixes, accessibility improvements and dependable maintenance for websites that need a better second chapter.",
  },
];

const process = [
  { number: "01", title: "Understand", copy: "We clarify the audience, purpose, content, constraints and the job the website needs to do." },
  { number: "02", title: "Art direct", copy: "We establish the visual direction, page structure, typography, image approach and interaction principles." },
  { number: "03", title: "Build and refine", copy: "I implement the real interface, then review the details across screen sizes and real devices." },
  { number: "04", title: "Launch and hand over", copy: "We test the finished experience, deploy it, and make sure the source and next steps are clear." },
];

function ProjectVisual({ visual }: { visual: string }) {
  if (visual === "northline") {
    return (
      <div className="projectMock northlineMock" aria-label="Northline Advisory interface preview">
        <div className="mockBrowser"><i /><i /><i /><span>northline.advisory</span></div>
        <div className="northlineNav"><b>NORTHLINE<span>.</span></b><small>ABOUT&nbsp;&nbsp; SERVICES&nbsp;&nbsp; INSIGHTS</small><em>LET&apos;S TALK ↗</em></div>
        <div className="northlineHero"><div><small>INDEPENDENT ADVISORY</small><strong>Clarity for<br />what comes next.</strong><p>Considered advice for important decisions.</p><em>EXPLORE SERVICES ↗</em></div><div className="northlineShape"><span>01</span><b>STRATEGY<br />&amp; DIRECTION</b></div></div>
        <div className="northlineFoot"><span>BUILT AROUND YOUR NEXT MOVE</span><span>01 / 03</span></div>
      </div>
    );
  }
  if (visual === "forme") {
    return (
      <div className="projectMock formeMock" aria-label="Forme Objects storefront interface preview">
        <div className="mockBrowser"><i /><i /><i /><span>forme.objects / collection</span></div>
        <div className="formeNav"><b>FORME</b><small>OBJECTS&nbsp;&nbsp; JOURNAL&nbsp;&nbsp; ABOUT</small><strong>BAG (0)</strong></div>
        <div className="formeTitle"><small>OBJECTS FOR EVERYDAY LIVING</small><b>Quiet forms.<br /><i>Lasting presence.</i></b></div>
        <div className="formeProducts"><div className="formeProduct pOne"><span>01 / CERAMIC</span><b>THE ARC<br />VESSEL</b></div><div className="formeProduct pTwo"><span>02 / LIGHTING</span><b>STUDY<br />LAMP</b></div><div className="formeProduct pThree"><span>03 / OBJECT</span><b>FORM<br />STOOL</b></div></div>
      </div>
    );
  }
  return (
    <div className="projectMock relayMock" aria-label="Relay Workspace dashboard interface preview">
      <div className="mockBrowser"><i /><i /><i /><span>relay.workspace / overview</span></div>
      <div className="relayApp"><aside><b>r<span>.</span></b><i>⌂</i><i>▦</i><i>◷</i><i>⚙</i></aside><div className="relayMain"><div className="relayTop"><small>WORKSPACE / OVERVIEW</small><b>ET</b></div><h4>Your work,<br /><span>in one place.</span></h4><p>A clearer view of what matters today.</p><div className="relayStats"><div><small>IN PROGRESS</small><b>08</b></div><div><small>COMPLETED</small><b>24</b></div><div><small>THIS WEEK</small><b>12h</b></div></div><div className="relayRows"><i /><i /><i /></div></div></div>
    </div>
  );
}

export default function Home() {
  return (
    <main id="main">
      <a className="skipLink" href="#mainContent">Skip to content</a>
      <header className="siteHeader">
        <div className="headerInner">
          <a className="wordmark" href="#home" aria-label="Okpe.dev home">okpe<span>.</span>dev</a>
          <nav className="desktopNav" aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#capabilities">Capabilities</a>
            <a href="#about">About</a>
            <a className="navContact" href="#contact">Start a project <span aria-hidden="true">↗</span></a>
          </nav>
          <details className="mobileNav">
            <summary aria-label="Open navigation menu"><span /><span /></summary>
            <nav aria-label="Mobile navigation">
              <a href="#work">Work</a><a href="#capabilities">Capabilities</a><a href="#about">About</a><a href="#contact">Start a project ↗</a>
            </nav>
          </details>
        </div>
      </header>

      <div id="mainContent">
        <section className="hero sectionWrap" id="home">
          <div className="heroMeta"><span>INDEPENDENT FRONTEND DEVELOPER</span><span>BASED IN NIGERIA · WORKING WORLDWIDE</span></div>
          <div className="heroGrid">
            <div className="heroCopy">
              <p className="eyebrow"><span className="statusDot" /> OPEN TO SELECT PROJECTS</p>
              <h1>Digital work<br />with <em>character.</em></h1>
              <p className="heroIntro">I&apos;m Etchie — I build thoughtful websites and digital experiences for people with something worth putting into the world.</p>
              <div className="heroActions"><a className="button buttonPrimary" href="#work">Explore selected work <span>↗</span></a><a className="underLink" href="#contact">Have a project in mind? <span>↗</span></a></div>
            </div>
            <div className="heroArtwork" aria-label="Architectural visual and custom-built interface previews">
              <div className="heroPhoto"><img src="/images/okpe-architecture.png" alt="Minimal architectural interior with soft daylight and sculptural concrete forms" /></div>
              <div className="heroFloating heroFloatingTop"><span>OKPE.DEV / FIELD NOTES</span><b>001 — 027</b></div>
              <div className="heroFloating heroFloatingBottom"><strong>Space to think.<br /><i>Room to build.</i></strong><span>INDEPENDENT BY DESIGN</span></div>
              <div className="heroStamp">O<span>.</span></div>
            </div>
          </div>
          <div className="heroBottomLine"><span>STRATEGY IN THE DETAILS. CARE IN THE BUILD.</span><a href="#intro">SCROLL TO EXPLORE <span>↓</span></a></div>
        </section>

        <section className="introSection" id="intro">
          <div className="sectionWrap introGrid"><span className="eyebrow">A SMALL INDEPENDENT PRACTICE</span><div><h2>Not more noise.<br /><em>More meaning.</em></h2><p>A website is often the first real interaction someone has with a business. It should feel considered, explain the value clearly and make the next step easy.</p></div></div>
        </section>

        <section className="workSection sectionWrap" id="work">
          <div className="sectionLead"><div><span className="eyebrow">SELECTED DIRECTIONS / 01—03</span><h2>Work with a<br /><em>point of view.</em></h2></div><p>A growing collection of in-development projects and concept studies. Each will link to a real, working build when it is complete — never presented as a client commission when it is not.</p></div>
          <div className="projectList">
            {projects.map((project) => (
              <article className={`projectCard project-${project.visual}`} key={project.number}>
                <div className="projectVisualWrap"><ProjectVisual visual={project.visual} /><span className="projectIndex">{project.number} / 03</span></div>
                <div className="projectDetails"><div className="projectTitleLine"><span className="projectType">{project.type}</span><span className="projectStatus">{project.status}</span></div><h3>{project.name}</h3><p>{project.description}</p><div className="projectTags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
              </article>
            ))}
          </div>
          <p className="workDisclosure">Project status is labelled honestly. Full case studies and live links will be added only after each demonstration is complete, tested and ready to explore.</p>
        </section>

        <section className="standardSection" id="standard">
          <div className="sectionWrap standardGrid"><div className="standardLead"><span className="eyebrow">THE WORK BEHIND THE LOOK</span><h2>Designed with care.<br /><em>Built to work.</em></h2><p>Good visuals are only the beginning. Every project should be useful, accessible, responsive and ready for the real world.</p></div><div className="standardList"><article><span>01</span><div><h3>Real frontend implementation</h3><p>Semantic HTML, considered React components and maintainable CSS — written for the actual needs of the project.</p></div></article><article><span>02</span><div><h3>Responsive by intention</h3><p>Layouts, navigation and interactions are designed and tested for phones, tablets and larger screens.</p></div></article><article><span>03</span><div><h3>Thoughtful details</h3><p>Accessible controls, clear states, useful feedback, performance and the small decisions that make a site feel complete.</p></div></article><article><span>04</span><div><h3>Ready for handover</h3><p>A tested build, a clear deployment and organised source code — with practical guidance for what comes next.</p></div></article></div></div>
        </section>

        <section className="capabilitiesSection sectionWrap" id="capabilities">
          <div className="sectionLead"><div><span className="eyebrow">WAYS WE CAN WORK TOGETHER</span><h2>Useful work.<br /><em>Made properly.</em></h2></div><p>Focused development support for founders, independent professionals and growing teams.</p></div>
          <div className="capabilityGrid">{capabilities.map((item) => <article className="capabilityCard" key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.copy}</p><a href="#contact" aria-label={`Discuss ${item.title}`}>Discuss a project ↗</a></article>)}</div>
        </section>

        <section className="processSection">
          <div className="sectionWrap"><div className="sectionLead"><div><span className="eyebrow">A CLEAR WAY OF WORKING</span><h2>From first thought<br /><em>to final detail.</em></h2></div><p>A good result comes from a clear brief, considered decisions and a build that gets tested properly.</p></div><div className="processGrid">{process.map((item) => <article key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div></div>
        </section>

        <section className="aboutSection" id="about">
          <div className="sectionWrap aboutGrid"><div className="aboutVisual"><div className="aboutCodeCanvas"><div className="aboutCodeTop"><span>OKPE.DEV / BUILD NOTES</span><b>01 — 04</b></div><div className="aboutCodeMain"><span>INDEPENDENTLY BUILT</span><strong>Thoughtful<br /><i>by default.</i></strong><p>Structure · Detail · Delivery</p></div><div className="aboutCodeLines"><i /><i /><i /><i /><i /></div></div><div className="aboutCaption"><span>INDEPENDENT DEVELOPER</span><b>ET / 2027</b></div><div className="aboutBlueCard"><span>CORE TOOLKIT</span><b>HTML · CSS · JS<br />React · Next.js</b></div></div><div className="aboutCopy"><span className="eyebrow">THE PERSON BEHIND THE WORK</span><h2>Hello, I&apos;m<br /><em>Etchie.</em></h2><p>I&apos;m the founder of Okpe.dev — an independent web development practice built around thoughtful design and careful frontend work.</p><p>I work with HTML, CSS, JavaScript, React and Next.js to turn ideas into clear, responsive digital experiences. I enjoy the process of taking a rough brief, finding the right structure and bringing it to life in the browser.</p><p>When we work together, you deal directly with me. I stay close to the details, communicate clearly and build around the real needs of your project.</p><a className="underLink" href="#contact">Tell me what you&apos;re working on <span>↗</span></a></div></div>
        </section>

        <section className="contactSection sectionWrap" id="contact"><div className="contactEyebrow"><span className="eyebrow">HAVE SOMETHING IN MIND?</span><span>DIRECT PROJECT ENQUIRIES</span></div><div className="contactGrid"><h2>Let&apos;s make<br /><em>it matter.</em></h2><div className="contactCopy"><p>Tell me what you&apos;re building, what isn&apos;t working or what you wish your website could do better. We can start with a conversation.</p><a className="button buttonPrimary" href="mailto:b9etchie@gmail.com?subject=Project%20enquiry">Start a conversation <span>↗</span></a><a className="contactEmail" href="mailto:b9etchie@gmail.com">b9etchie@gmail.com</a></div></div></section>
      </div>

      <footer className="siteFooter"><div className="sectionWrap"><div className="footerTop"><a className="wordmark footerWordmark" href="#home">okpe<span>.</span>dev</a><p>Independent web development.<br />Thoughtful digital experiences.</p><a className="backTop" href="#home">Back to top ↑</a></div><div className="footerBottom"><span>© 2027 OKPE.DEV</span><span>INDEPENDENTLY BUILT · WORKING WORLDWIDE</span></div></div></footer>
    </main>
  );
}