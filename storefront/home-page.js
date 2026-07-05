const imageIcon = `
  <span class="ps-image-icon" aria-hidden="true">
    <span class="ps-image-icon__sun"></span>
    <span class="ps-image-icon__mountain ps-image-icon__mountain--small"></span>
    <span class="ps-image-icon__mountain ps-image-icon__mountain--large"></span>
  </span>
`;

const symbolIcons = {
  chart: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4 19h16L12 3Z"/><path d="M12 9v5"/></svg>`,
  pattern: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 19 14-14"/><path d="M7 7h.01M11 5h.01M5 11h.01M13 13h.01M17 11h.01M11 17h.01"/></svg>`,
  phase: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 5 20h14L12 4Z"/></svg>`,
  dual: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9"/><path d="M12 3v5h5"/><path d="M9 15h3a3 3 0 0 0 0-6h-1"/></svg>`,
  map: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 6 5-2 6 2 5-2v14l-5 2-6-2-5 2V6Z"/><path d="M9 4v14M15 6v14"/></svg>`,
  insight: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 9 9-9 9-9-9 9-9Z"/><path d="M9 12h6M13 8l4 4-4 4"/></svg>`,
};

const serviceImages = {
  clarity: "assets/plutoniumsol/clarity-chart-card.png",
  processAssessment: "assets/plutoniumsol/process-assessment.png",
  processInterpretation: "assets/plutoniumsol/process-interpretation.png",
  processGuidance: "assets/plutoniumsol/process-guidance.png",
  results: "assets/plutoniumsol/results-clarity-card.png",
  wideBanner: "assets/plutoniumsol/wide-navigation-banner.png",
  blogSidereal: "assets/plutoniumsol/blog-tropical-sidereal.png",
  blogPatterns: "assets/plutoniumsol/blog-repeating-patterns.png",
  blogNavigation: "assets/plutoniumsol/blog-chart-navigation.png",
};

const featureList = [
  ["chart", "Understand your natal blueprint"],
  ["pattern", "Recognize patterns in your choices"],
  ["phase", "Navigate the next phase with intention"],
];

const methodItems = [
  {
    icon: "dual",
    titleLines: ["Dual system", "interpretation"],
    body: "Tropical and sidereal readings complement each other by bridging interpretive gaps.",
  },
  {
    icon: "map",
    titleLines: ["Trajectory", "mapping"],
    body: "We identify where you are now and chart the path toward your structural potential.",
  },
  {
    icon: "insight",
    titleLines: ["Actionable", "insight"],
    body: "Each consultation yields specific guidance rather than abstract spiritual generalities.",
  },
];

const steps = [
  {
    title: "Assessment and chart review",
    body: "We examine your natal blueprint across tropical and sidereal systems.",
    image: serviceImages.processAssessment,
    alt: "Natal chart assessment with layered astrological transit paths.",
  },
  {
    title: "Interpretation and pattern recognition",
    body: "We reveal the structural patterns driving your current situation.",
    image: serviceImages.processInterpretation,
    alt: "Astrological pattern map with connected transit nodes.",
  },
  {
    title: "Direction and actionable guidance",
    body: "You leave with concrete steps toward alignment and your true trajectory.",
    image: serviceImages.processGuidance,
    alt: "Guidance path through an astrological chart toward an alignment point.",
  },
];

const testimonials = [
  {
    quote: '"I finally understood why I kept making the same choices. The chart showed me exactly what I needed to see."',
    name: "Sarah Mitchell",
    role: "Entrepreneur, Toronto",
  },
  {
    quote: '"This wasn\'t vague spirituality. It was precise, practical, and it changed how I approach my career."',
    name: "James Chen",
    role: "Executive, Singapore",
  },
  {
    quote: '"I came in stuck. I left with a map. That map has guided every major decision since."',
    name: "Elena Rodriguez",
    role: "Designer, Mexico City",
  },
];

const blogCards = [
  {
    tag: "Astrology",
    time: "7 min read",
    title: "Tropical versus sidereal astrology explained",
    body: "Understand the two systems and why both matter for your chart.",
    image: serviceImages.blogSidereal,
    alt: "Two overlapping astrological chart systems.",
  },
  {
    tag: "Alignment",
    time: "5 min read",
    title: "Why you keep repeating the same patterns",
    body: "Your chart reveals the structural reasons behind recurring choices.",
    image: serviceImages.blogPatterns,
    alt: "Looping transit paths showing repeated patterns.",
  },
  {
    tag: "Direction",
    time: "6 min read",
    title: "How to use your chart as a navigation tool",
    body: "Practical steps for turning astrological insight into real-world action.",
    image: serviceImages.blogNavigation,
    alt: "Astrological navigation map with a route marker.",
  },
];

function actionRow(primary = "Consult", secondary = "Learn") {
  return `
    <div class="ps-actions">
      <a class="ps-button ps-button--light" href="#shop">${primary}</a>
      <a class="ps-button ps-button--dark" href="#about">${secondary}</a>
    </div>
  `;
}

function arrowAction(label = "Arrow") {
  return `<a class="ps-arrow-link" href="#shop"><span>${label}</span><span aria-hidden="true">&rsaquo;</span></a>`;
}

function mediaImage(src, alt) {
  return `<img src="${src}" alt="${alt}" loading="lazy" decoding="async" />`;
}

export function renderHomePage({ els }) {
  els.app.innerHTML = `
    <div class="ps-home">
      <section class="ps-hero ps-section-dark">
        <div class="ps-hero__inner">
          <h1>Discover your<br />path with the<br />help of<br />astrology</h1>
          <p>
            You sense that something isn't quite right. PlutoniumSol employs both tropical
            and sidereal astrology as a detailed diagnostic instrument to uncover the reasons
            behind your feelings of stagnation, misalignment, or doubt. We bridge the
            distance between your current self and the person you're fundamentally
            designed to be.
          </p>
          ${actionRow("Consult", "Learn")}
        </div>
      </section>

      <section class="ps-alignment">
        <div>
          <h2>Alignment<br />through<br />precision</h2>
          <p>We exist to close the gap between who you are now and who you're built to become.</p>
        </div>
      </section>

      <section class="ps-split ps-section-dark">
        <div class="ps-split__copy">
          <span class="ps-kicker">Clarity</span>
          <h2>Why you feel<br />stuck and what<br />to do</h2>
          <p>
            Most people don't understand what's behind their struggles. They sense something
            isn't right, but find it hard to put into words. When applied with discipline,
            astrology reveals the hidden structures creating your confusion and provides
            concrete tools to work with.
          </p>
          <ul class="ps-icon-list">
            ${featureList
              .map(([icon, text]) => `<li><span>${symbolIcons[icon]}</span><strong>${text}</strong></li>`)
              .join("")}
          </ul>
          <div class="ps-inline-actions">
            <a class="ps-button ps-button--dark" href="#shop">Explore</a>
            ${arrowAction()}
          </div>
        </div>
        <div class="ps-media-card ps-media-card--large ps-media-card--image">
          ${mediaImage(serviceImages.clarity, "Astrological transit analysis desk with a chart and alignment marker.")}
        </div>
      </section>

      <section class="ps-method">
        <span class="ps-kicker">Method</span>
        <h2>How we read your<br />chart and why it<br />matters</h2>
        <p class="ps-lede">
          PlutoniumSol interprets both tropical and sidereal systems to give you a complete
          picture. This dual approach eliminates blind spots and reveals the full scope of
          your structural design.
        </p>
        <div class="ps-method__grid">
          ${methodItems
            .map(
              (item) => `
                <article>
                  <span class="ps-method__icon">${symbolIcons[item.icon]}</span>
                  <h3>${item.titleLines.join("<br />")}</h3>
                  <p>${item.body}</p>
                </article>
              `,
            )
            .join("")}
        </div>
        <div class="ps-inline-actions ps-inline-actions--center">
          <a class="ps-button ps-button--pale" href="#shop">Book</a>
          ${arrowAction()}
        </div>
      </section>

      <section class="ps-process ps-section-dark">
        <span class="ps-kicker">Process</span>
        <h2>Three steps to your<br />structural alignment</h2>
        <p class="ps-lede">
          A consultation with PlutoniumSol follows a clear path. We assess your chart,
          interpret both systems, and deliver a concrete plan you can act on immediately.
        </p>
        <div class="ps-process__grid">
          ${steps
            .map(
              (step) => `
                <article>
                  <div class="ps-media-card ps-media-card--step ps-media-card--image">${mediaImage(step.image, step.alt)}</div>
                  <h3>${step.title}</h3>
                  <p>${step.body}</p>
                </article>
              `,
            )
            .join("")}
        </div>
        <div class="ps-inline-actions ps-inline-actions--center">
          <a class="ps-button ps-button--dark" href="#shop">Book</a>
          ${arrowAction()}
        </div>
      </section>

      <section class="ps-results ps-section-dark">
        <div class="ps-results__copy">
          <span class="ps-kicker">Results</span>
          <h2>What clients<br />experience<br />through<br />precision<br />astrology</h2>
          <p>
            PlutoniumSol's approach produces measurable shifts in clarity and direction.
            Clients report understanding their patterns, making aligned decisions, and
            moving forward with confidence.
          </p>
          <div class="ps-stats">
            <div><strong>94%</strong><span>Report increased clarity about their life direction</span></div>
            <div><strong>87%</strong><span>Make significant decisions within three months</span></div>
          </div>
          <div class="ps-inline-actions">
            <a class="ps-button ps-button--dark" href="#shop">Consult</a>
            ${arrowAction()}
          </div>
        </div>
        <div class="ps-media-card ps-media-card--large ps-media-card--image">
          ${mediaImage(serviceImages.results, "Completed astrological chart and path map showing clarity after analysis.")}
        </div>
      </section>

      <section class="ps-testimonials ps-section-dark">
        <h2>Real voices</h2>
        <p>What clients say about their transformation</p>
        <div class="ps-testimonials__grid">
          ${testimonials
            .map(
              (item) => `
                <article>
                  <div class="ps-webflow">Webflow</div>
                  <blockquote>${item.quote}</blockquote>
                  <span class="ps-avatar">${imageIcon}</span>
                  <strong>${item.name}</strong>
                  <small>${item.role}</small>
                </article>
              `,
            )
            .join("")}
        </div>
      </section>

      <section class="ps-cta ps-section-dark">
        <h2>Stop drifting. Start<br />aligning.</h2>
        <p>Your chart holds the answers. Book a consultation and find your true direction.</p>
        ${actionRow("Consult", "Learn")}
      </section>

      <section class="ps-wide-image ps-section-dark">
        <div class="ps-media-card ps-media-card--image">
          ${mediaImage(serviceImages.wideBanner, "Wide astrological navigation banner with chart wheel and transit paths.")}
        </div>
      </section>

      <section class="ps-blog ps-section-dark" id="blog">
        <span class="ps-kicker">Insights</span>
        <h2>Learn from our blog</h2>
        <p>Explore articles on astrology, alignment, and navigating your life with intention.</p>
        <div class="ps-blog__grid">
          ${blogCards
            .map(
              (card) => `
                <article>
                  <div class="ps-media-card ps-media-card--blog ps-media-card--image">${mediaImage(card.image, card.alt)}</div>
                  <div class="ps-blog__meta"><span>${card.tag}</span><strong>${card.time}</strong></div>
                  <h3>${card.title}</h3>
                  <p>${card.body}</p>
                  <a href="#blog">Read more <span aria-hidden="true">&rsaquo;</span></a>
                </article>
              `,
            )
            .join("")}
        </div>
        <a class="ps-button ps-button--dark ps-blog__button" href="#blog">View all</a>
      </section>
    </div>
  `;
}
