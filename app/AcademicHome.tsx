import PhotoCarousel from "./PhotoCarousel";
import InterestsSection from "./InterestsSection";
import { FaEnvelope, FaGithub, FaLinkedinIn, FaOrcid } from "react-icons/fa6";
import { HiOutlineBookOpen } from "react-icons/hi2";

type ResearchPaper = {
  number: string;
  venue: string;
  title: string;
  text: string;
  href: string;
};

type Project = {
  title: string;
  category: string;
  highlight?: string;
  text: string;
  href: string;
};

type Publication = {
  year: string;
  title: string;
  venue: string;
  bibcode: string;
  featured: boolean;
};

type AcademicHomeProps = {
  researchAreas: ResearchPaper[];
  flagshipProjects: Project[];
  additionalProjects: Project[];
  publications: Publication[];
  featuredPublications: Publication[];
};

const featuredProject = {
  title: "The Impossible Dance: Proving Saari’s four-body conjecture after 56 years",
  category: "AI-assisted mathematics",
  text: "A proposed proof of Saari’s conjecture for four planar Newtonian bodies across all positive masses, developed at UIUC/NCSA with AI agents. The argument is backed by 144 symbolic and ball-arithmetic verifiers and 8,656 lines of Lean 4 with SymLean in-kernel certificates.",
  href: "https://saariproject.web.illinois.edu/",
  image: "/saari-preview.jpg",
  imageAlt: "Four planar stellar trajectories through time alongside the NCSA / UIUC Saari four-body proof summary.",
};

const partnerGroups = [
  {
    label: "Funding & programs",
    partners: [
      { name: "National Science Foundation", href: "https://www.nsf.gov/", logo: "/logos/nsf.svg" },
      { name: "U.S. Department of Energy", href: "https://www.energy.gov/", logo: "/logos/doe.svg" },
      { name: "Anthropic", href: "https://www.anthropic.com/", logo: "/logos/anthropic.svg" },
      { name: "ACME, Astrophysics Centre for Multimessenger studies in Europe", href: "https://www.acme-astro.eu/", logo: "/logos/acme.png" },
    ],
  },
  {
    label: "Collaborations & observatories",
    partners: [
      { name: "Vera C. Rubin Observatory", href: "https://rubinobservatory.org/", logo: "/logos/rubin.png" },
      { name: "SLAC National Accelerator Laboratory", href: "https://www.slac.stanford.edu/", logo: "/logos/slac.svg" },
      { name: "LSST Dark Energy Science Collaboration", href: "https://lsstdesc.org/", logo: "/logos/lsst-desc-logo.png" },
      { name: "Euclid Consortium", href: "https://www.euclid-ec.org/", logo: "/logos/euclid-consortium.png" },
      { name: "NOIRLab", href: "https://noirlab.edu/", logo: "/logos/noirlab.svg" },
    ],
  },
  {
    label: "United States",
    partners: [
      { name: "NCSA, University of Illinois Urbana-Champaign", href: "https://www.ncsa.illinois.edu/", logo: "/logos/ncsa-logo.svg" },
      { name: "Massachusetts Institute of Technology", href: "https://www.mit.edu/", logo: "/logos/mit.svg" },
      { name: "Boston University", href: "https://www.bu.edu/", logo: "/logos/boston-university.svg" },
    ],
  },
  {
    label: "United Kingdom",
    partners: [
      { name: "University of Sussex", href: "https://www.sussex.ac.uk/", logo: "/logos/sussex.png" },
      { name: "University of Cambridge", href: "https://www.cam.ac.uk/", logo: "/logos/cambridge.png" },
    ],
  },
  {
    label: "France",
    partners: [
      { name: "Sorbonne Université", href: "https://www.sorbonne-universite.fr/en", logo: "/logos/sorbonne.svg" },
      { name: "Institut d’Astrophysique de Paris", href: "https://www.iap.fr/", logo: "/logos/iap.png" },
      { name: "CNRS", href: "https://www.cnrs.fr/en", logo: "/logos/cnrs.svg" },
    ],
  },
  {
    label: "Italy",
    partners: [
      { name: "INAF, Istituto Nazionale di Astrofisica", href: "https://www.inaf.it/en", logo: "/logos/inaf.png" },
      { name: "Gran Sasso Science Institute", href: "https://www.gssi.it/", logo: "/logos/gssi.png" },
    ],
  },
  {
    label: "India & Kazakhstan",
    partners: [
      { name: "IUCAA", href: "https://www.iucaa.in/", logo: "/logos/iucaa.svg" },
      { name: "Indian Statistical Institute", href: "https://www.isical.ac.in/", logo: "/logos/isi.svg" },
      { name: "University of Calcutta", href: "https://www.caluniv.ac.in/", logo: "/logos/calcutta.svg" },
      { name: "Nazarbayev University", href: "https://nu.edu.kz/", logo: "/logos/nazarbayev.svg" },
      { name: "Kazakh-British Technical University", href: "https://kbtu.edu.kz/en/", logo: "/logos/kbtu.png" },
    ],
  },
];


const yahooVideoUrl = "https://www.yahoo.com/news/videos/u-researchers-solve-56-old-020435731.html";
const aolArticleUrl = "https://www.aol.com/articles/u-researchers-solve-56-old-020453000.html";

const saariImpact = [
  {
    label: "56-year-old conjecture, first posed in 1970",
    href: "https://saariproject.web.illinois.edu/",
  },
  {
    label: "Among 55 frontier physics problems on the OpenRSI benchmark",
    href: "https://huggingface.co/datasets/OpenPhysics-Bench/frontier-saari-4body",
  },
  {
    label: "Formally verified in Lean 4",
    href: "https://saariproject.web.illinois.edu/",
  },
  {
    label: "On Yahoo News and AOL",
    href: yahooVideoUrl,
  },
  {
    label: "Paper on arXiv, under review",
    href: "https://arxiv.org/abs/2612.01111",
  },
];

const mediaFeature = {
  outlet: "WCIA 3 News (CBS)",
  title: "UIUC team cracks 56-year-old mystery",
  text: "Local TV coverage of the Saari four-body conjecture work at the University of Illinois.",
  href: "https://www.wcia.com/news/champaign-county/u-of-i-researchers-solve-56-year-old-equation-with-help-of-ai/",
  watchHref: yahooVideoUrl,
  image: "/wcia-poster.jpg",
  imageAlt: "WCIA 3 News segment: Ayan Mitra and Phuong Cao presenting the four-body proof, headline reading UIUC team cracks 56-year-old mystery.",
};

const mediaCoverage = [
  {
    outlet: "The Daily Illini",
    date: "Dec 2026",
    title: "UI researchers prove 56-year-old math conjecture with AI",
    href: "https://dailyillini.com/news-stories/science-technology/2026/12/11/ui-researchers-prove-56-year-old-math-conjecture-with-ai/",
  },
  {
    outlet: "Ojeo (Spanish)",
    date: "Dec 2026",
    title: "Mitra y Cao proponen prueba de la conjetura de Saari para cuatro cuerpos",
    href: "https://ojeo.com/noticia/mitra-y-cao-proponen-prueba-de-la-conjetura-de-saari-para-cuatro-cuerpos/",
  },
];

const recentNews = [
  {
    date: "Dec 2026",
    title: "WCIA 3 News segment on the Saari proof also on Yahoo News and AOL",
    href: yahooVideoUrl,
  },
  {
    date: "Dec 2026",
    title: "Released a proposed proof of Saari’s four-body conjecture, with Lean 4 verification",
    href: "https://saariproject.web.illinois.edu/",
  },
  {
    date: "Nov 2026",
    title: "Awarded $50,000 in Claude credits through Anthropic's AI for Science program",
    href: "https://www.anthropic.com/",
  },
  {
    date: "Oct 2026",
    title: "Awarded 1,500 GPU hours on NCSA DeltaAI through an NSF ACCESS Explore allocation (PI)",
    href: "https://allocations.access-ci.org/",
  },
  {
    date: "Oct 2026",
    title: "Gave a seminar at the Boston University HET/Cosmo Seminar",
    href: "https://sites.bu.edu/cosmology/events/?eid=321406",
  },
  {
    date: "2026",
    title: "Appointed as Panel Member for the NOIRLab Time Allocation Committee (2026B)",
    href: "https://noirlab.edu/",
  },
  {
    date: "2025–2026",
    title: "Awarded ACME-TNA Grant",
    href: "https://www.acme-astro.eu/tna-calls-centre-of-expertise/",
  },
  {
    date: "Jul 2026",
    title: "Fully photometric LSST supernova cosmology analysis published in The Astrophysical Journal",
    href: "https://doi.org/10.3847/1538-4357/ae7a41",
  },
  {
    date: "2026",
    title: "FlowSN published in Monthly Notices of the Royal Astronomical Society",
    href: "https://ui.adsabs.harvard.edu/abs/2026MNRAS.550g1046B/abstract",
  },
  {
    date: "2026",
    title: "Joint cosmological probes study with Srinivasan Raghunathan published in The Astrophysical Journal",
    href: "https://ui.adsabs.harvard.edu/abs/2026ApJ..1003..246R/abstract",
  },
  {
    date: "2026",
    title: "Recognized as an LSST DESC Builder",
    href: "https://lsstdesc.org/pages/builders.html",
  },
];

export default function AcademicHome({
  researchAreas,
  flagshipProjects,
  additionalProjects,
  publications,
  featuredPublications,
}: AcademicHomeProps) {
  return (
    <div className="academicPage" id="home">
      <nav className="academicNav" aria-label="Primary navigation">
        <div className="academicNavInner">
          <a className="academicBrand" href="#home">Ayan Mitra</a>
          <div className="academicNavLinks">
            <a href="#home">Home</a>
            <a href="#research">Research</a>
            <a href="#updates">News</a>
            <a href="#media">Media</a>
            <a href="#projects">Projects</a>
            <a href="#publications">Publications</a>
            <a href="#photos">Photos</a>
            <a href="#interests">Interests</a>
            <a href="/Ayan_Mitra_CV.pdf">CV</a>
            <a
              href="https://drive.google.com/drive/folders/1Sr4PWaOAeZ1rUgfjF2_El8llAb30WtdX?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Certificates
            </a>
          </div>
        </div>
      </nav>

      <div className="academicHero">
        <img
          src="/hero-banner.jpg"
          alt="Ayan Mitra working at a laptop in a wood-paneled room"
          width={2000}
          height={598}
          fetchPriority="high"
        />
      </div>

      <div className="academicFrame">
        <main className="academicMain">
          <header className="academicIntro">
            <h1 className="academicVisuallyHidden">Ayan Mitra</h1>
            <p>
              I am a Pipeline Scientist for the LSST Dark
              Energy Science Collaboration and a CAPS Fellow at the National Center
              for Supercomputing Applications, University of Illinois Urbana Champaign.
              I develop reliable scientific workflows for supernova cosmology,
              time domain analysis, machine learning, and statistical inference.
            </p>
            <p>
              My work connects realistic simulations, data validation, photometric
              classification, uncertainty propagation, bias correction, and cosmological
              parameter estimation across large computing systems.
            </p>
            <div className="academicContactLinks">
              <a className="contactEmail" href="mailto:ayan@illinois.edu" aria-label="Email Ayan Mitra">
                <FaEnvelope aria-hidden="true" />
                <span>Email</span>
              </a>
              <a className="contactGithub" href="https://github.com/am610/" aria-label="Ayan Mitra on GitHub">
                <FaGithub aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a className="contactLinkedin" href="https://www.linkedin.com/in/ayan-mitra-supernova/" aria-label="Ayan Mitra on LinkedIn">
                <FaLinkedinIn aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a className="contactOrcid" href="https://orcid.org/0000-0002-9436-8871" aria-label="Ayan Mitra on ORCID">
                <FaOrcid aria-hidden="true" />
                <span>ORCID</span>
              </a>
              <a className="contactAds" href="https://ui.adsabs.harvard.edu/user/libraries/LiNzugQqT8O3JaIcS3XMeQ" aria-label="Ayan Mitra publications on ADS">
                <HiOutlineBookOpen aria-hidden="true" />
                <span>ADS</span>
              </a>
            </div>
          </header>

          <section className="academicSection" id="updates">
            <div className="academicSectionTitle">
              <h2>News</h2>
            </div>
            <div className="academicNewsList">
              {recentNews.map((item) => (
                <article key={item.title}>
                  <time>{item.date}</time>
                  <a href={item.href}>{item.title}</a>
                </article>
              ))}
            </div>
          </section>

          <section className="academicSection" id="media">
            <div className="academicSectionTitle">
              <h2>In the Media</h2>
              <a href="https://saariproject.web.illinois.edu/">Saari project website</a>
            </div>
            <article className="academicMediaFeature">
              <a className="academicMediaPoster" href={mediaFeature.watchHref} aria-label={`Watch on Yahoo News: ${mediaFeature.title}`}>
                <img src={mediaFeature.image} alt={mediaFeature.imageAlt} width={1200} height={672} loading="lazy" />
                <span className="academicPlayBadge" aria-hidden="true">▶ Watch on Yahoo News</span>
              </a>
              <div>
                <p className="academicMeta">{mediaFeature.outlet}</p>
                <h3><a href={mediaFeature.href}>{mediaFeature.title}</a></h3>
                <p>{mediaFeature.text}</p>
                <div className="academicMediaLogos">
                  <a href={yahooVideoUrl} aria-label="Watch on Yahoo News">
                    <img className="academicLogoYahooNews" src="/logos/yahoo-news.svg" alt="Yahoo News" height={22} />
                  </a>
                  <a href={aolArticleUrl} aria-label="Read on AOL">
                    <img className="academicLogoAol" src="/logos/aol.svg" alt="AOL" height={18} />
                  </a>
                </div>
              </div>
            </article>
            <div className="academicNewsList academicMediaList">
              {mediaCoverage.map((item) => (
                <article key={item.href}>
                  <time>{item.date}</time>
                  <a href={item.href}>
                    <strong>{item.outlet}:</strong> {item.title}
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section className="academicSection" id="research">
            <div className="academicSectionTitle">
              <h2>Current Research</h2>
            </div>
            <div className="academicResearchList">
              {researchAreas.map((paper) => (
                <article key={paper.number}>
                  <span>{paper.number}</span>
                  <div>
                    <p className="academicMeta">{paper.venue}</p>
                    <h3><a href={paper.href}>{paper.title}</a></h3>
                    <p>{paper.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="academicSection" id="projects">
            <div className="academicSectionTitle">
              <h2>Software and Projects</h2>
              <a href="https://github.com/am610?tab=repositories">All public repositories</a>
            </div>
            <article className="academicFeaturedProject">
              <a className="academicFeaturedImage" href={featuredProject.href} aria-label={featuredProject.title}>
                <img src={featuredProject.image} alt={featuredProject.imageAlt} width={1200} height={630} loading="lazy" />
              </a>
              <div>
                <p className="academicMeta">{featuredProject.category}</p>
                <h3><a href={featuredProject.href}>{featuredProject.title}</a></h3>
                <p>{featuredProject.text}</p>
                <ul className="academicImpact">
                  {saariImpact.map((item) => (
                    <li key={item.label}>
                      <a href={item.href}>{item.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
            <div className="academicProjectList">
              {flagshipProjects.map((project) => (
                <article key={project.title}>
                  <p className="academicMeta">{project.category}</p>
                  <h3><a href={project.href}>{project.title}</a></h3>
                  <p>{project.text}</p>
                  {project.highlight ? <span>{project.highlight}</span> : null}
                </article>
              ))}
            </div>
            <details className="academicDetails">
              <summary>More applied machine learning and quantitative projects</summary>
              <div className="academicMoreProjects">
                {additionalProjects.map((project) => (
                  <a href={project.href} key={project.title}>
                    <strong>{project.title}</strong>
                    <span>{project.category}</span>
                  </a>
                ))}
              </div>
            </details>
          </section>

          <section className="academicSection" id="publications">
            <div className="academicSectionTitle">
              <h2>Selected Publications</h2>
              <a href="https://ui.adsabs.harvard.edu/user/libraries/LiNzugQqT8O3JaIcS3XMeQ">ADS library</a>
            </div>
            <div className="academicPublicationList">
              {featuredPublications.map((publication, index) => (
                <article key={publication.bibcode}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>
                      <a href={`https://ui.adsabs.harvard.edu/abs/${publication.bibcode}/abstract`}>
                        {publication.title}
                      </a>
                    </h3>
                    <p>{publication.venue}, {publication.year}</p>
                  </div>
                </article>
              ))}
            </div>
            <details className="academicDetails">
              <summary>Complete supplied ADS library with {publications.length} records</summary>
              <div className="academicAllPublications">
                {publications.map((publication) => (
                  <a
                    href={`https://ui.adsabs.harvard.edu/abs/${publication.bibcode}/abstract`}
                    key={publication.bibcode}
                  >
                    <time>{publication.year}</time>
                    <span>{publication.title}</span>
                  </a>
                ))}
              </div>
            </details>
          </section>

          <PhotoCarousel />
          <InterestsSection />
        </main>

        <aside className="academicSidebar" aria-label="Profile information">
          <img className="academicPortrait" src="/ayan-mitra.jpg" alt="Ayan Mitra" />

          <section>
            <h2>Position</h2>
            <div className="academicPositionEntry">
              <a className="academicInstitutionLogo academicLogoDesc" href="https://lsstdesc.org/" target="_blank" rel="noopener noreferrer" aria-label="LSST DESC official website">
                <img src="/logos/lsst-desc-logo.png" alt="LSST DESC" />
              </a>
              <p><strong>Pipeline Scientist</strong><br />LSST Dark Energy Science Collaboration</p>
            </div>
            <div className="academicPositionEntry">
              <a className="academicInstitutionLogo academicLogoNcsa" href="https://www.ncsa.illinois.edu/" target="_blank" rel="noopener noreferrer" aria-label="NCSA official website">
                <img src="/logos/ncsa-logo.svg" alt="NCSA" />
              </a>
              <p><strong>CAPS Fellow</strong><br />NCSA, University of Illinois Urbana Champaign</p>
            </div>
          </section>

          <section>
            <h2>Research Areas</h2>
            <p>Supernova cosmology</p>
            <p>Scientific machine learning</p>
            <p>Time domain analysis</p>
            <p>Bayesian inference</p>
            <p>Large scale scientific workflows</p>
          </section>

          <section>
            <h2>Open Software</h2>
            <p>
              Contributor to <a href="https://github.com/RickKessler/SNANA">SNANA</a>,
              a software package for supernova and time domain simulation, analysis,
              and cosmology workflows.
            </p>
            <p><strong>74</strong> merged contributions to this collaboration software.</p>
          </section>

          <section>
            <h2>Recognition</h2>
            <p><a href="https://lsstdesc.org/pages/builders.html">LSST DESC Builder</a>, 2026</p>
            <p><a href="https://www.anthropic.com/">Anthropic AI for Science</a> Awardee, 2026</p>
            <p>CAPS Fellow</p>
            <p>Rubin Postdoctoral Fellow</p>
            <p>Lagrange Fellow<br />Institut d’Astrophysique de Paris, during PhD</p>
          </section>

          <section>
            <h2>Services</h2>
            <p><a href="https://noirlab.edu/">NOIRLab</a> Time Allocation Committee (TAC) Panelist</p>
            <p>Reviewer for MNRAS, AJ, ApJ, Universe, Nature Astronomy, and other journals</p>
          </section>

          <section>
            <h2>Experience</h2>
            <p><strong>2023 to present</strong><br />Pipeline Scientist, Rubin Observatory and LSST DESC</p>
            <p><strong>2021 to 2023</strong><br />LSST Postdoctoral Fellow, IUCAA</p>
            <p><strong>2019 to 2020</strong><br />Postdoctoral Researcher, Energy Cosmos Laboratory</p>
          </section>

          <section>
            <h2>Education</h2>
            <div className="academicEducationEntry">
              <a className="academicInstitutionLogo academicLogoSorbonne" href="https://www.sorbonne-universite.fr/en" aria-label="Sorbonne Université official website">
                <img src="https://www.sorbonne-universite.fr/sites/default/files/media/2019-10/logo_4.svg" alt="Sorbonne Université" />
              </a>
              <p><strong>PhD, 2016</strong><br />Supernova Cosmology, Sorbonne Université</p>
            </div>
            <div className="academicEducationEntry">
              <a className="academicInstitutionLogo academicLogoSussex" href="https://www.sussex.ac.uk/" aria-label="University of Sussex official website">
                <img src="https://www.sussex.ac.uk/images/logo.png" alt="University of Sussex" />
              </a>
              <p><strong>MSc, 2013</strong><br />Astronomy and Astrophysics, University of Sussex</p>
            </div>
            <div className="academicEducationEntry">
              <a className="academicInstitutionLogo academicLogoCalcutta" href="https://www.caluniv.ac.in/" aria-label="University of Calcutta official website">
                <img src="https://www.caluniv.ac.in/assets/images/CU_LOGO-large-PNG.png" alt="University of Calcutta" />
              </a>
              <p>
                <strong>2008 to 2011</strong><br />
                <a href="https://www.sxccal.edu/">St. Xavier’s College</a><br />
                <a href="https://www.caluniv.ac.in/">University of Calcutta</a>
              </p>
            </div>
          </section>

          <section>
            <h2>Research Record</h2>
            <p><strong>33</strong> records in ADS library</p>
            <p><strong>76</strong> works in ORCID</p>
            <p><strong>79</strong> public GitHub repositories</p>
          </section>
        </aside>
      </div>

      <section className="academicPartners" aria-label="Affiliations, funding and collaborators">
        <div className="academicPartnersInner">
          <h2>Affiliations, funding &amp; collaborators</h2>
          <div className="academicPartnerGroups">
            {partnerGroups.map((group) => (
              <div className="academicPartnerGroup" key={group.label}>
                <h3>{group.label}</h3>
                <ul>
                  {group.partners.map((partner) => (
                    <li key={partner.name}>
                      <a href={partner.href} target="_blank" rel="noopener noreferrer" aria-label={partner.name} title={partner.name}>
                        <img src={partner.logo} alt={partner.name} loading="lazy" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="academicFooter">
        <div className="academicFooterInner">
          <div className="academicFooterLeft">
            <p className="academicFooterBrand">Ayan Mitra</p>
            <p className="academicFooterSub">Pipeline Scientist, LSST DESC · CAPS Fellow, NCSA</p>
            <p className="academicFooterCopy">© 2026 Ayan Mitra. All rights reserved.</p>
          </div>
          <div className="academicFooterRight">
            <div className="academicFooterNav">
              <a href="#home">Home</a>
              <a href="#research">Research</a>
              <a href="#projects">Projects</a>
              <a href="#publications">Publications</a>
              <a href="#photos">Photos</a>
              <a href="#interests">Interests</a>
              <a href="/Ayan_Mitra_CV.pdf" target="_blank" rel="noopener noreferrer">CV</a>
            </div>
            <a href="mailto:ayan@illinois.edu" className="academicFooterEmail">
              <FaEnvelope /> ayan@illinois.edu
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
