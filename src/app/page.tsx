import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Dna,
  Globe2,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Leaf,
  Lightbulb,
  Microscope,
  UsersRound,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const pillars = [
  {
    title: "Heritage, Identity & Ancestry",
    description:
      "Explore ancestry, reconnect with family histories, and strengthen identity, belonging, and cultural connection.",
    Icon: Leaf,
  },
  {
    title: "Health & Genomics",
    description:
      "Build awareness of family health history, genomics, and informed conversations about prevention and wellbeing.",
    Icon: HeartPulse,
  },
  {
    title: "Healing & Community Wellness",
    description:
      "Connect people with culturally grounded education, wellness resources, and supportive communities.",
    Icon: HeartHandshake,
  },
  {
    title: "Research, Data & Innovation",
    description:
      "Support more inclusive research conversations, responsible data practices, and community centred innovation.",
    Icon: Microscope,
  },
  {
    title: "Education & Workforce Development",
    description:
      "Create pathways for learning, mentorship, training, and professional growth across relevant fields.",
    Icon: GraduationCap,
  },
];

const otherInitiatives = [
  {
    title: "GenAfrica Initiative",
    description:
      "Community DNA education, genealogy, family health awareness, and outreach that brings learning closer to people.",
    href: "/genafrica-initiative",
    label: "Explore GenAfrica",
    Icon: Globe2,
  },
  {
    title: "AGL Fellowship Academy",
    description:
      "Training, mentorship, and workforce pathways in genealogy, genomics, community health, and related fields.",
    href: "/afrigenetry-fellowship",
    label: "Explore the Fellowship",
    Icon: GraduationCap,
  },
  {
    title: "Rooted30",
    description:
      "A global campaign toward 2030 focused on ancestry education, family health awareness, and inclusion.",
    href: "/rooted30",
    label: "Discover Rooted30",
    Icon: Leaf,
  },
];

function DnaIllustration() {
  return (
    <svg
      className="aglh-dna-svg"
      viewBox="0 0 360 560"
      role="img"
      aria-label="Illustration of a DNA double helix"
    >
      <defs>
        <linearGradient id="aglh-green-strand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2E9660" />
          <stop offset="1" stopColor="#14452F" />
        </linearGradient>
        <linearGradient id="aglh-brown-strand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C9A27A" />
          <stop offset="1" stopColor="#6B4630" />
        </linearGradient>
      </defs>
      {Array.from({ length: 19 }, (_, index) => {
        const y = 28 + index * 28;
        const angle = (index / 18) * Math.PI * 4;
        const x1 = 180 + Math.sin(angle) * 102;
        const x2 = 180 - Math.sin(angle) * 102;
        return (
          <line
            key={index}
            x1={x1}
            y1={y}
            x2={x2}
            y2={y}
            stroke="#C9A27A"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.8"
          />
        );
      })}
      <path
        d="M180 24 C45 92 45 162 180 210 C315 258 315 328 180 378 C45 428 45 492 180 536"
        fill="none"
        stroke="url(#aglh-brown-strand)"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M180 24 C315 92 315 162 180 210 C45 258 45 328 180 378 C315 428 315 492 180 536"
        fill="none"
        stroke="url(#aglh-green-strand)"
        strokeWidth="9"
        strokeLinecap="round"
      />
      {Array.from({ length: 19 }, (_, index) => {
        const y = 28 + index * 28;
        const angle = (index / 18) * Math.PI * 4;
        const x1 = 180 + Math.sin(angle) * 102;
        const x2 = 180 - Math.sin(angle) * 102;
        return (
          <g key={`node-${index}`}>
            <circle cx={x1} cy={y} r="5" fill="#E0A23B" />
            <circle cx={x2} cy={y} r="5" fill="#5DA46A" />
          </g>
        );
      })}
    </svg>
  );
}

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return <span className="aglh-eyebrow">{children}</span>;
}

export default function Home() {
  return (
    <>
      <a className="aglh-skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main" className="agl-home2027">
        <section className="aglh-hero" id="top" aria-labelledby="home-title">
          <div className="aglh-hero-pattern" aria-hidden="true" />
          <div className="aglh-wrap aglh-hero-layout">
            <div className="aglh-hero-copy">
              <SectionEyebrow>AfriGenetry Link</SectionEyebrow>
              <h1 id="home-title">
                Our Roots. <span>Our Health.</span> Our Future.
              </h1>
              <p className="aglh-hero-subtitle">
                Connecting Heritage, Health, and Healing Through DNA.
              </p>
              <p className="aglh-lead">
                We connect Africans and people of African descent with ancestry
                education, family health awareness, community experiences, and
                opportunities to help shape a more inclusive future.
              </p>
              <div className="aglh-button-row">
                <Link className="aglh-button aglh-button-green" href="#work">
                  Explore our work <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
                <Link className="aglh-button aglh-button-outline" href="#mission">
                  Discover our mission <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="aglh-hero-art">
              <div className="aglh-hero-orbit" />
              <div className="aglh-hero-disc" />
              <DnaIllustration />
              <span className="aglh-chip aglh-chip-heritage"><i /> Heritage</span>
              <span className="aglh-chip aglh-chip-health"><i /> Health</span>
              <span className="aglh-chip aglh-chip-healing"><i /> Healing</span>
            </div>
          </div>
        </section>

        <section className="aglh-intro-strip" aria-label="Our approach">
          <div className="aglh-wrap">
            <p>
              DNA can open a door. <strong>Knowledge, connection, and support</strong>{" "}
              help us move forward.
            </p>
          </div>
        </section>

        <section className="aglh-section aglh-section-white" id="why">
          <div className="aglh-wrap">
            <div className="aglh-two-column aglh-why-layout">
              <div>
                <SectionEyebrow>Why we exist</SectionEyebrow>
                <h2>
                  The Future of DNA Is Advancing. <em>Too Many Are Still Being Left Behind.</em>
                </h2>
                <p className="aglh-lead aglh-spaced">
                  From ancestry discoveries to genomic health research, new
                  possibilities are emerging. Yet many families still face
                  interrupted histories, unequal access to information, and
                  uncertainty about what to do after receiving DNA results.
                </p>
              </div>
              <div className="aglh-facts">
                <article className="aglh-fact aglh-fact-green">
                  <span className="aglh-fact-number"><UsersRound size={30} /></span>
                  <div>
                    <h3>Interrupted histories</h3>
                    <p>
                      Displacement, missing records, and gaps in family
                      knowledge can make ancestral connections difficult to trace.
                    </p>
                  </div>
                </article>
                <article className="aglh-fact aglh-fact-brown">
                  <span className="aglh-fact-number"><Dna size={30} /></span>
                  <div>
                    <h3>Unequal representation</h3>
                    <p>
                      African ancestry remains underrepresented in many major
                      genomic research datasets and conversations.
                    </p>
                  </div>
                </article>
              </div>
            </div>

            <div className="aglh-challenge-grid">
              {[
                ["01", "Interrupted histories", "Displacement and missing records can make ancestral connections difficult to trace."],
                ["02", "Genomic gaps", "African ancestry remains underrepresented in many major genomic datasets."],
                ["03", "Unknown family health", "Families may lack information that helps them ask informed health questions."],
                ["04", "Unequal access", "Education, genealogy support, wellness resources, and guidance are not equally available."],
              ].map(([number, title, description]) => (
                <article className="aglh-card" key={number}>
                  <span className="aglh-number">{number}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>

            <div className="aglh-after-dna">
              <div>
                <h3>What happens <em>after</em> DNA?</h3>
                <p>A result may be a starting point. Understanding its meaning can take all of this:</p>
              </div>
              <div className="aglh-tags" aria-label="What supports discovery">
                <span>Historical records</span>
                <span>Family stories</span>
                <span>Health education</span>
                <span>Qualified guidance</span>
                <span>Community connection</span>
              </div>
            </div>
          </div>
        </section>

        <section className="aglh-section aglh-mission" id="mission">
          <div className="aglh-wrap aglh-two-column">
            <div>
              <SectionEyebrow>Our mission</SectionEyebrow>
              <h2>We Connect <em>What Matters.</em></h2>
              <p className="aglh-mission-quote">Discovery should not end with a DNA result.</p>
            </div>
            <div className="aglh-mission-copy">
              <p>
                AfriGenetry Link connects heritage, health, and healing for
                people of African ancestry everywhere through ethical DNA
                education, community engagement, preventive health awareness,
                resource navigation, and meaningful partnerships.
              </p>
              <p>
                We bring together DNA and genealogy organizations, healthcare
                professionals, researchers, educators, wellness providers, and
                community partners. We do not replace their expertise. We help
                people find it and understand the next steps.
              </p>
              <p className="aglh-strong">
                Because what comes after discovery matters just as much as
                discovery itself.
              </p>
              <Link className="aglh-button aglh-button-brown" href="/about">
                Learn more about AGL <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="aglh-section aglh-section-white aglh-pillars" id="pillars">
          <div className="aglh-wrap">
            <div className="aglh-section-heading aglh-centered">
              <SectionEyebrow>Our foundation</SectionEyebrow>
              <h2>Five Pillars. <em>One Connected Mission.</em></h2>
            </div>
            <div className="aglh-pillar-grid">
              {pillars.map(({ title, description, Icon }, index) => (
                <article className="aglh-pillar" key={title}>
                  <div className="aglh-icon-circle"><Icon size={31} strokeWidth={1.7} aria-hidden="true" /></div>
                  <span className="aglh-pillar-number">0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="aglh-section aglh-section-cream" id="work">
          <div className="aglh-wrap">
            <div className="aglh-section-heading aglh-centered">
              <SectionEyebrow>Featured experiences</SectionEyebrow>
              <h2>Discovery Is <em>Only the Beginning.</em></h2>
              <p className="aglh-lead">
                We bring people, knowledge, culture, and trusted resources
                together through meaningful experiences.
              </p>
            </div>

            <article className="aglh-feature" id="deeper-than-dna">
              <div className="aglh-feature-panel aglh-feature-green">
                <span className="aglh-badge">Featured global discovery experience</span>
                <h3>Deeper Than DNA</h3>
                <p className="aglh-feature-tagline">Three Days. Three Questions. A World of Discovery.</p>
                <ul className="aglh-question-list">
                  <li><strong>Who Am I?</strong><span>Identity, belonging, and personal stories</span></li>
                  <li><strong>Where Do I Come From?</strong><span>Ancestry, family history, and cultural roots</span></li>
                  <li><strong>What Runs in My Family?</strong><span>Family health history and preventive awareness</span></li>
                </ul>
              </div>
              <div className="aglh-feature-body">
                <p>
                  A global discovery experience movement connecting heritage,
                  health, and healing through DNA education, genealogy,
                  culture, family health awareness, storytelling, wellness,
                  and reconnection.
                </p>
                <div className="aglh-days"><span>Heritage Day</span><span>Health Day</span><span>Healing Day</span></div>
                <a className="aglh-button aglh-button-green" href="https://deeperthandna.org/" target="_blank" rel="noopener noreferrer">
                  Discover Deeper Than DNA <ArrowUpRight size={18} aria-hidden="true" />
                </a>
                <p className="aglh-note">
                  Global experiences, including a proposed Brazil 2027 edition,
                  remain subject to planning and confirmation.
                </p>
              </div>
            </article>

            <article className="aglh-feature aglh-feature-reverse" id="campus-discovery">
              <div className="aglh-feature-body aglh-campus-body">
                <SectionEyebrow>Featured campus experience</SectionEyebrow>
                <h3>AGL Campus Discovery</h3>
                <p className="aglh-feature-tagline-dark">
                  Discover your heritage. Understand your health. Connect with your roots.
                </p>
                <p>
                  A traveling campus experience empowering young people to
                  explore identity, ancestry, family history, family health
                  history, and preventive health awareness through interactive
                  learning, cultural storytelling, and meaningful conversations
                  supported by medical students and other trained facilitators.
                </p>
                <p>
                  Guided by three questions: Who Am I? Where Do I Come From?
                  What Runs in My Family?
                </p>
                <Link className="aglh-button aglh-button-brown" href="/campus-identity-reconnection-tour">
                  Explore Campus Discovery <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
              <div className="aglh-feature-panel aglh-feature-brown" id="campus-circles">
                <span className="aglh-badge">Student chapters</span>
                <h3>AGL Campus Circles</h3>
                <p className="aglh-feature-tagline">Where discovery becomes community.</p>
                <p>
                  Permanent student chapters continue the journey through
                  mentorship, peer education, volunteering, leadership,
                  cultural exchange, and community projects.
                </p>
                <div className="aglh-circles-callout">
                  <strong>Campus Discovery</strong>
                  <p>starts the conversation on campus. Campus Circles keeps it going all year.</p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="aglh-section aglh-section-white" id="more">
          <div className="aglh-wrap">
            <div className="aglh-section-heading aglh-centered">
              <SectionEyebrow>More ways to connect</SectionEyebrow>
              <h2>Explore Our <em>Other Initiatives.</em></h2>
              <p className="aglh-lead">
                Each program contributes to our wider mission of connecting
                heritage, health, and healing.
              </p>
            </div>
            <div className="aglh-initiative-grid">
              {otherInitiatives.map(({ title, description, href, label, Icon }) => (
                <article className="aglh-initiative-card" key={title}>
                  <div className="aglh-initiative-icon"><Icon size={30} aria-hidden="true" /></div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <Link className="aglh-text-link" href={href}>{label} <ArrowRight size={17} aria-hidden="true" /></Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="aglh-section aglh-section-cream" id="impact">
          <div className="aglh-wrap aglh-two-column aglh-impact-layout">
            <div>
              <SectionEyebrow>Our community in action</SectionEyebrow>
              <h2>Real People. <em>Real Stories.</em> Meaningful Connections.</h2>
              <p className="aglh-lead aglh-spaced">
                On November 14, 2026, AfriGenetry Link hosted the Dallas
                Community DNA Pop Up at The DEC Network at RedBird.
              </p>
              <p>
                Families across generations explored ancestry, family history,
                and health questions together. The experience helped shape our
                vision for what happens beyond DNA discovery.
              </p>
              <p className="aglh-impact-quote">
                Behind every DNA result is a person. Behind every family name is a story.
              </p>
              <Link className="aglh-button aglh-button-green" href="/impact-reports">
                Explore our impact <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <div className="aglh-impact-mosaic" aria-label="Illustrative spaces for approved AGL community photographs">
              <div className="aglh-impact-tile aglh-impact-tile-main"><span>Community discovery</span></div>
              <div className="aglh-impact-tile aglh-impact-tile-family"><span>Family history</span></div>
              <div className="aglh-impact-tile aglh-impact-tile-people"><span>Connection</span></div>
              <p className="aglh-photo-note">Illustrative placeholders. Replace with approved, consented AGL event photography before launch.</p>
            </div>
          </div>
        </section>

        <section className="aglh-section aglh-section-white" id="voices">
          <div className="aglh-wrap aglh-two-column aglh-voices-layout">
            <div>
              <SectionEyebrow>AGL conversation series</SectionEyebrow>
              <h2>Voices <em>That Matter.</em></h2>
              <p className="aglh-lead aglh-spaced">
                Different Experiences. Different Expertise. One Conversation About Our Future.
              </p>
              <p>
                Conversations with researchers, healthcare professionals,
                genealogists, cultural voices, and community members about
                ancestry, identity, family health history, wellness, and genomic inclusion.
              </p>
              <Link className="aglh-button aglh-button-brown" href="/voices-that-matter">
                Explore conversations <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <div className="aglh-voice-card">
              <span className="aglh-badge">Illustrative preview</span>
              <div className="aglh-play-mark"><BookOpen size={36} aria-hidden="true" /></div>
              <p>Voices That Matter</p>
              <small>Replace with an approved episode link or embed when available.</small>
            </div>
          </div>
        </section>

        <section className="aglh-section aglh-tripleh" id="tripleh">
          <div className="aglh-wrap aglh-two-column aglh-tripleh-layout">
            <div>
              <span className="aglh-status-badge"><span /> Digital innovation · In development</span>
              <SectionEyebrow>Introducing TripleH</SectionEyebrow>
              <h2>Heritage. Health. Healing. <em>One Connected Experience.</em></h2>
              <p className="aglh-lead aglh-tripleh-lead">
                Our envisioned digital platform will help people explore
                educational resources, family health awareness, genealogy,
                wellness information, and relevant professional connections in one place.
              </p>
              <p>
                DNA will be optional. People should be able to explore, learn,
                and connect without uploading genetic data.
              </p>
              <Link className="aglh-button aglh-button-white" href="/tripleh">
                Discover TripleH <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <div className="aglh-phone-preview" role="img" aria-label="Concept preview of the TripleH platform, not a live product">
              <div className="aglh-phone-top" />
              <div className="aglh-phone-tabs"><span>Heritage</span><span>Health</span><span>Healing</span></div>
              {[1, 2, 3].map((item) => (
                <div className="aglh-phone-row" key={item}>
                  <span />
                  <div><i /><i /></div>
                </div>
              ))}
              <p>Concept preview. Not a live product.</p>
            </div>
          </div>
        </section>

        <section className="aglh-section aglh-section-cream aglh-global" id="global">
          <div className="aglh-wrap aglh-two-column aglh-global-layout">
            <div className="aglh-global-art" role="img" aria-label="Illustration representing connections between Africa and the global diaspora">
              <Globe2 size={160} strokeWidth={0.8} aria-hidden="true" />
              <span className="aglh-global-dot aglh-global-dot-one" />
              <span className="aglh-global-dot aglh-global-dot-two" />
              <span className="aglh-global-dot aglh-global-dot-three" />
              <span className="aglh-global-path aglh-global-path-one" />
              <span className="aglh-global-path aglh-global-path-two" />
            </div>
            <div>
              <SectionEyebrow>Our global vision</SectionEyebrow>
              <h2>Our Stories Cross Borders. <em>So Does Our Mission.</em></h2>
              <p className="aglh-lead aglh-spaced">
                We are building relationships across Africa and the diaspora
                to bring heritage education, family health awareness, community
                discovery, and meaningful partnerships closer to people everywhere.
              </p>
              <p>Our proposed 2027 Deeper Than DNA experiences include:</p>
              <div className="aglh-places"><span>Brazil</span><span>Kenya</span><span>Ghana</span></div>
              <p className="aglh-note">Locations and dates remain subject to confirmation.</p>
            </div>
          </div>
        </section>

        <section className="aglh-section aglh-cta" id="involved">
          <div className="aglh-wrap aglh-centered">
            <SectionEyebrow>Get involved</SectionEyebrow>
            <h2>Your Story Matters. Your Participation Makes a Difference.</h2>
            <p className="aglh-lead">
              Whether you want to explore your roots, understand family health
              history, share expertise, volunteer, partner, or support the
              mission, there is a place for you in the AfriGenetry Link community.
            </p>
            <div className="aglh-button-row aglh-button-row-center">
              <Link className="aglh-button aglh-button-white" href="/get-involved">Join our community <ArrowRight size={18} aria-hidden="true" /></Link>
              <Link className="aglh-button aglh-button-ghost-light" href="/volunteer-application">Volunteer</Link>
              <Link className="aglh-button aglh-button-ghost-light" href="/partner-with-us">Partner with us</Link>
              <Link className="aglh-button aglh-button-ghost-light" href="/donate">Support our mission</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
