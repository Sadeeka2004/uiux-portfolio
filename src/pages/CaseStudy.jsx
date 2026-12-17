
import { Link, useParams } from "react-router-dom";
import caseStudies from "../data/caseStudies";
import CaseStudyLayout from "../components/CaseStudyLayout";
import "../components/CaseStudy.css";

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="cs-section-heading">
      {eyebrow && <span className="cs-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ImageFrame({ src, alt, className = "" }) {
  if (!src) return null;

  return (
    <div className={`cs-image-frame ${className}`}>
      <img src={src} alt={alt} loading="lazy" />
    </div>
  );
}

function CaseStudy({ project }) {
  const isFinora = project.slug === "finora";
  const isDayTrace = project.slug === "daytrace";
  const isFreshBite = project.slug === "freshbite";

  const hasResearch = project.research?.activities?.length > 0;
  const hasTechStack = project.techStack?.length > 0;
  const hasTesting = project.testing;

  return (
    <CaseStudyLayout project={project}>
      <article className="case-study-page">

        {/* HERO */}
        <section className="cs-hero">
          <div className="cs-hero-content">
            <Link to="/" className="cs-back">
              ← All projects
            </Link>

            <span className="cs-eyebrow">
              PROJECT {project.number} / CASE STUDY
            </span>

            <h1>{project.name}</h1>
            <p className="cs-hero-category">{project.category}</p>
            <p className="cs-hero-tagline">{project.tagline}</p>
            <p className="cs-hero-summary">{project.summary}</p>

            <div className="cs-meta-grid">
              <div>
                <span>ROLE</span>
                <strong>{project.role}</strong>
              </div>
              <div>
                <span>PLATFORM</span>
                <strong>{project.platform}</strong>
              </div>
              <div>
                <span>TOOLS</span>
                <strong>{project.tools}</strong>
              </div>
              <div>
                <span>PROJECT TYPE</span>
                <strong>{project.projectType}</strong>
              </div>
            </div>

            <div className="cs-hero-actions">
              {project.designUrl && (
                <a
                  href={project.designUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cs-primary-button"
                >
                  Explore in Figma ↗
                </a>
              )}

              {project.links?.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="cs-primary-button"
                >
                  View live website ↗
                </a>
              )}

              {project.links?.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="cs-secondary-button"
                >
                  View GitHub ↗
                </a>
              )}
            </div>
          </div>

          <div className="cs-hero-visual">
            <ImageFrame
              src={project.heroImage}
              alt={`${project.name} project preview`}
              className={isFinora ? "cs-finora-hero-image" : ""}
            />
          </div>
        </section>

        {/* PROJECT OVERVIEW */}
        <section className="cs-section cs-overview-section">
          <SectionHeading
            eyebrow="01 / THE PROJECT"
            title="Project overview"
            description="Understanding the idea, the audience and the purpose behind the project."
          />

          <div className="cs-overview-grid">
            <div className="cs-overview-copy">
              <h3>About the project</h3>
              <p>{project.overview}</p>

              <h3>{isFinora ? "Design hypothesis" : "The challenge"}</h3>
              <p>{project.challenge}</p>

              <h3>The goal</h3>
              <p>{project.goal}</p>

              <h3>Target audience</h3>
              <p>{project.audience}</p>
            </div>

            {project.overviewImage && (
              <ImageFrame
                src={project.overviewImage}
                alt={`${project.name} project overview board`}
                className="cs-overview-image"
              />
            )}
          </div>

          {!isDayTrace && project.contribution && (
            <div className="cs-individual-note">
              <span>MY CONTRIBUTION</span>
              <p>{project.contribution}</p>
            </div>
          )}

          {isDayTrace && (
            <div className="cs-individual-note">
              <span>MY CONTRIBUTION</span>
              <p>
                This was an individually developed university project.
                I completed the application analysis, system design,
                frontend and backend implementation, testing and
                documentation. The four assigned peers contributed
                as stakeholders, not as developers.
              </p>
            </div>
          )}
        </section>

        {/* RESEARCH */}
        {hasResearch && (
          <section className="cs-section cs-research-section">
            <SectionHeading
              eyebrow="02 / UNDERSTANDING THE USERS"
              title={project.research.title}
              description={project.research.description}
            />

            <div className="cs-research-grid">
              {project.research.activities.map((item, index) => (
                <div className="cs-research-card" key={item.title}>
                  <span className="cs-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PROCESS */}
        <section className="cs-section cs-process-section">
          <SectionHeading
            eyebrow={isDayTrace ? "03 / MY APPROACH" : "02 / MY APPROACH"}
            title={isDayTrace ? "Development process" : "Designing the experience"}
            description="The key stages involved in shaping the project."
          />

          <div className="cs-process-grid">
            {project.approach?.map((item, index) => (
              <div className="cs-process-card" key={item.title}>
                <span className="cs-card-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURES */}
        <section className="cs-section">
          <SectionHeading
            eyebrow={isDayTrace ? "04 / APPLICATION CAPABILITIES" : "03 / WHAT IT OFFERS"}
            title="Key features"
            description="The main capabilities and experiences included in the project."
          />

          <div className="cs-feature-grid">
            {project.features?.map((feature, index) => (
              <div className="cs-feature-card" key={feature.title}>
                <span className="cs-feature-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </section>


        {/* FRESHBITE WEBSITE SCREENSHOTS */}
        {isFreshBite && project.gallery?.length > 0 && (
          <section className="cs-section cs-implementation-section">
            <SectionHeading
              eyebrow="04 / WEBSITE PREVIEW"
              title="A closer look at FreshBite"
              description="Explore the visual presentation and main sections of the FreshBite Café website."
            />

            <div className="cs-implementation-grid">
              {project.gallery.map((item, index) => (
                <div className="cs-implementation-card" key={item.title}>
                  <div className="cs-implementation-image">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                    />
                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="cs-implementation-copy">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}


        {/* DAYTRACE IMPLEMENTATION SHOWCASE */}
        {isDayTrace && project.gallery?.length > 0 && (
          <section className="cs-section cs-implementation-section">
            <SectionHeading
              eyebrow="05 / THE IMPLEMENTATION"
              title="Inside DayTrace Kegalle"
              description="A closer look at the application interfaces and features I developed."
            />

            <div className="cs-implementation-grid">
              {project.gallery.map((item, index) => (
                <div className="cs-implementation-card" key={item.title}>
                  <div className="cs-implementation-image">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                    />
                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="cs-implementation-copy">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}


        {/* FINORA SCREENS */}
        {isFinora && (
          <section className="cs-section cs-screens-section">
            <SectionHeading
              eyebrow="04 / THE INTERFACE"
              title="From structure to screens"
              description="A look at the high-fidelity mobile interface and its key screens."
            />

            {project.screensImage && (
              <div className="cs-screen-overview">
                <ImageFrame
                  src={project.screensImage}
                  alt="Finora complete 12-screen mobile application presentation"
                />
                <p className="cs-image-caption">
                  Finora — 12 high-fidelity mobile screens.
                </p>
              </div>
            )}

            <div className="cs-screen-grid">
              {project.screens?.map((screen, index) => (
                <div className="cs-screen-card" key={screen.title}>
                  <div className="cs-screen-image">
                    <img
                      src={screen.image}
                      alt={screen.title}
                      loading="lazy"
                    />
                  </div>
                  <div className="cs-screen-copy">
                    <span>
                      SCREEN {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3>{screen.title}</h3>
                    <p>{screen.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* DESIGN DECISIONS */}
        {project.designDecisions?.length > 0 && (
          <section className="cs-section">
            <SectionHeading
              eyebrow={isDayTrace ? "06 / DESIGN & SYSTEM DECISIONS" : "05 / DESIGN THINKING"}
              title={isDayTrace ? "Key system decisions" : "Key design decisions"}
              description="The thinking behind the main choices made throughout the project."
            />

            <div className="cs-decision-list">
              {project.designDecisions.map((decision, index) => (
                <div className="cs-decision-item" key={decision.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{decision.title}</h3>
                    <p>{decision.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TECHNOLOGY STACK */}
        {hasTechStack && (
          <section className="cs-section cs-tech-section">
            <SectionHeading
              eyebrow="07 / BUILT WITH"
              title="Technology stack"
              description="The technologies and tools used to develop the application."
            />

            <div className="cs-tech-grid">
              {project.techStack.map((item, index) => (
                <div className="cs-tech-card" key={item.category}>
                  <span className="cs-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="cs-tech-category">{item.category}</span>
                  <h3>{item.technologies}</h3>
                </div>
              ))}
            </div>
          </section>
        )}


{isDayTrace && (
  <section className="cs-section cs-architecture-section">
    <div className="cs-section-heading">
      <span className="cs-eyebrow">UNDER THE HOOD</span>
      <h2>System Architecture</h2>
      <p>
        DayTrace Kegalle follows a full-stack architecture
        connecting the frontend, backend, database and
        external mapping services.
      </p>
    </div>

    <div className="cs-architecture-flow">

      <div className="cs-architecture-card frontend">
        <span className="cs-architecture-number">01</span>
        <span className="cs-architecture-label">PRESENTATION LAYER</span>
        <h3>Frontend Application</h3>
        <p>
          React.js, Vite and Tailwind CSS
        </p>
        <ul>
          <li>Attraction discovery interface</li>
          <li>Search and filtering</li>
          <li>Day-visit planner</li>
          <li>Admin dashboard</li>
        </ul>
      </div>

      <div className="cs-architecture-connector">
        <span>API communication</span>
        <div className="cs-architecture-arrow">↓</div>
      </div>

      <div className="cs-architecture-card backend">
        <span className="cs-architecture-number">02</span>
        <span className="cs-architecture-label">APPLICATION LAYER</span>
        <h3>Backend Application</h3>
        <p>
          Node.js and Express.js
        </p>
        <ul>
          <li>Server-side application logic</li>
          <li>API request handling</li>
          <li>Data processing</li>
          <li>Application operations</li>
        </ul>
      </div>

      <div className="cs-architecture-connector">
        <span>Database operations · Mongoose</span>
        <div className="cs-architecture-arrow">↓</div>
      </div>

      <div className="cs-architecture-card database">
        <span className="cs-architecture-number">03</span>
        <span className="cs-architecture-label">DATA LAYER</span>
        <h3>Database</h3>
        <p>
          MongoDB Atlas and Mongoose
        </p>
        <ul>
          <li>Application data storage</li>
          <li>Attraction information</li>
          <li>Database document management</li>
        </ul>
      </div>

    </div>


<div className="cs-architecture-storage">
  <span className="cs-architecture-label">FILE MANAGEMENT</span>
  <h3>Backend File Storage</h3>
  <p>
    Uploaded attraction images and branding files are
    managed by the backend. MongoDB stores their
    references and related metadata.
  </p>
</div>


    <div className="cs-architecture-external">
      <div className="cs-architecture-external-heading">
        <span className="cs-eyebrow">EXTERNAL SERVICES</span>
        <h3>Mapping & Route Services</h3>
      </div>

      <div className="cs-architecture-external-grid">
        <div className="cs-architecture-service">
          <span className="cs-service-icon">01</span>
          <h4>Leaflet + OpenStreetMap</h4>
          <p>
            Interactive maps and geographical
            visualisation of tourist attractions.
          </p>
        </div>

        <div className="cs-architecture-service">
          <span className="cs-service-icon">02</span>
          <h4>OSRM</h4>
          <p>
            Driving route previews between
            selected destinations.
          </p>
        </div>
      </div>
    </div>

    <p className="cs-architecture-note">
      Leaflet and OpenStreetMap support interactive map visualisation, while the browser requests driving-route estimates directly from OSRM.
    </p>
  </section>
)}


{isDayTrace && (
  <section className="cs-section cs-challenges-section">
    <div className="cs-section-heading">
      <span className="cs-eyebrow">PROBLEM SOLVING</span>
      <h2>Development Challenges</h2>
      <p>
        Building DayTrace involved solving practical
        challenges related to data consistency, mapping,
        file management and application state.
      </p>
    </div>

    <div className="cs-challenges-grid">

      <article className="cs-challenge-card">
        <span className="cs-challenge-number">01</span>
        <span className="cs-challenge-tag">DATA MANAGEMENT</span>
        <h3>Maintaining Consistent Attraction Data</h3>

        <div className="cs-challenge-block">
          <h4>The challenge</h4>
          <p>
            Attraction information needed to remain
            consistent across cards, detail pages,
            maps, galleries and the day planner.
          </p>
        </div>

        <div className="cs-challenge-block solution">
          <h4>My approach</h4>
          <p>
            Established a consistent attraction data
            structure and used shared services and
            normalisation logic. An explicit primary-image
            flag and model validation helped maintain
            gallery consistency.
          </p>
        </div>
      </article>

      <article className="cs-challenge-card">
        <span className="cs-challenge-number">02</span>
        <span className="cs-challenge-tag">GEOSPATIAL LOGIC</span>
        <h3>Handling Coordinates & Route Calculations</h3>

        <div className="cs-challenge-block">
          <h4>The challenge</h4>
          <p>
            Map coordinates, attraction radius checks,
            stored approximate distances and external
            route estimates required different calculations.
          </p>
        </div>

        <div className="cs-challenge-block solution">
          <h4>My approach</h4>
          <p>
            Separated these calculations and handled
            coordinate ordering and distance-unit
            conversion when processing OSRM route
            responses.
          </p>
        </div>
      </article>

      <article className="cs-challenge-card">
        <span className="cs-challenge-number">03</span>
        <span className="cs-challenge-tag">FILE MANAGEMENT</span>
        <h3>Managing Image Uploads & Storage</h3>

        <div className="cs-challenge-block">
          <h4>The challenge</h4>
          <p>
            Uploaded images were stored in the backend
            file system, while their references and
            metadata were maintained in MongoDB.
            Both needed coordinated updates.
          </p>
        </div>

        <div className="cs-challenge-block solution">
          <h4>My approach</h4>
          <p>
            Implemented Multer-based upload handling
            and cleanup utilities to manage uploaded
            files alongside database changes.
          </p>
        </div>
      </article>

      <article className="cs-challenge-card">
        <span className="cs-challenge-number">04</span>
        <span className="cs-challenge-tag">STATE MANAGEMENT</span>
        <h3>Separating Application State</h3>

        <div className="cs-challenge-block">
          <h4>The challenge</h4>
          <p>
            Visitor planning, favourites and administrator
            authentication had different responsibilities
            and needed independent state management.
          </p>
        </div>

        <div className="cs-challenge-block solution">
          <h4>My approach</h4>
          <p>
            Organised shared state using separate React
            contexts, keeping public planning features
            independent from administrator session handling.
          </p>
        </div>
      </article>

    </div>

    <div className="cs-challenges-takeaway">
      <span className="cs-eyebrow">KEY TAKEAWAY</span>
      <h3>Beyond making features work.</h3>
      <p>
        This project strengthened my understanding of
        data ownership, validation, external service
        integration, file handling and maintainable
        application architecture.
      </p>
    </div>
  </section>
)}



        {/* DESIGN SYSTEM */}
        {isFinora && (
          <section className="cs-section cs-design-system">
            <SectionHeading
              eyebrow="06 / VISUAL FOUNDATION"
              title="Design system"
              description="The visual foundations that create a consistent experience across Finora."
            />

            <div className="cs-system-intro">
              <div>
                <h3>Colour palette</h3>
                <p>
                  A calm, clear palette combining deep navy with emerald
                  highlights and light neutral surfaces.
                </p>
              </div>

              <div className="cs-colour-grid">
                {project.palette?.map((colour) => (
                  <div className="cs-colour-card" key={colour.hex}>
                    <div
                      className="cs-colour-swatch"
                      style={{ backgroundColor: colour.hex }}
                    />
                    <strong>{colour.name}</strong>
                    <span>{colour.hex}</span>
                    <small>{colour.usage}</small>
                  </div>
                ))}
              </div>
            </div>

            <div className="cs-type-showcase">
              <div>
                <h3>Typography</h3>
                <p>{project.typography?.description}</p>
              </div>
              <div className="cs-type-sample">
                <span>INTER / TYPEFACE</span>
                <strong>Ag</strong>
                <p>Clear. Simple. Readable.</p>
              </div>
            </div>

            <div className="cs-ui-foundations">
              <h3>Interface foundations</h3>
              <div className="cs-ui-tags">
                <span>Reusable components</span>
                <span>Consistent spacing</span>
                <span>Clear hierarchy</span>
                <span>Rounded surfaces</span>
                <span>Readable typography</span>
                <span>Consistent navigation</span>
              </div>
            </div>

            {project.designSystemUrl && (
              <a
                href={project.designSystemUrl}
                target="_blank"
                rel="noreferrer"
                className="cs-text-link"
              >
                Explore the Figma design system ↗
              </a>
            )}
          </section>
        )}

        {/* TESTING */}
        {hasTesting && (
          <section className="cs-section cs-testing-section">
            <SectionHeading
              eyebrow="08 / VERIFICATION"
              title={project.testing.title}
              description={project.testing.description}
            />

            <div className="cs-testing-panel">
              <div className="cs-testing-result">
                <span className="cs-testing-label">TEST RESULTS</span>
                <strong>
                  {project.testing.passed}
                  <span> / {project.testing.total}</span>
                </strong>
                <p>{project.testing.result}</p>
              </div>

              <div className="cs-testing-visual">
                <div className="cs-testing-bar">
                  <div
                    className="cs-testing-bar-fill"
                    style={{
                      width: `${
                        project.testing.total
                          ? (project.testing.passed / project.testing.total) * 100
                          : 0
                      }%`
                    }}
                  />
                </div>
                <div className="cs-testing-legend">
                  <span>
                    <i className="cs-testing-dot" />
                    Passed: {project.testing.passed}
                  </span>
                  <span>
                    Total test cases: {project.testing.total}
                  </span>
                </div>
              </div>
            </div>

            <p className="cs-testing-note">
              This result represents the manual test cases recorded in the
              project report. It should not be interpreted as a complete
              usability, security or performance evaluation.
            </p>
          </section>
        )}

        {/* FINORA USER JOURNEY */}
        {isFinora && (
          <section className="cs-section cs-journey-section">
            <SectionHeading
              eyebrow="07 / EXPERIENCE FLOW"
              title="A simple journey through Finora"
              description="The main navigation and transaction journey demonstrated by the clickable prototype."
            />

            <div className="cs-journey-flow">
              {["Welcome", "Sign in", "Home", "Add transaction", "Activity"].map(
                (step, index, items) => (
                  <div className="cs-journey-step" key={step}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{step}</strong>
                    {index < items.length - 1 && (
                      <span className="cs-journey-arrow">→</span>
                    )}
                  </div>
                )
              )}
            </div>

            <p className="cs-journey-note">
              This is a simplified representation of the main interaction
              journey, not a separate exported user-flow diagram.
            </p>
          </section>
        )}

        {/* HIGHLIGHTS */}
        <section className="cs-section cs-highlights-section">
          <SectionHeading
            eyebrow={
  isDayTrace
    ? "09 / PROJECT DELIVERABLES"
    : isFreshBite
    ? "05 / PROJECT HIGHLIGHTS"
    : "08 / PROJECT HIGHLIGHTS"
}
            title={isDayTrace ? "Project deliverables" : "What was created"}
            description="The main outcomes and deliverables completed for this project."
          />

          <div className="cs-highlight-grid">
            {project.highlights?.map((item) => (
              <div className="cs-highlight-item" key={item}>
                <span>✓</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* REFLECTION */}
        <section className="cs-section cs-reflection-section">
          <SectionHeading
            eyebrow={
  isDayTrace
    ? "10 / REFLECTION"
    : isFinora
    ? "09 / REFLECTION"
    : "06 / REFLECTION"
}
            title="What I learned"
            description="Key takeaways from working on this project."
          />

          <div className="cs-reflection-grid">
            {project.learnings?.map((item, index) => (
              <div className="cs-reflection-card" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* LIMITATIONS */}
        {project.limitations?.length > 0 && (
          <section className="cs-section cs-limitations-section">
            <SectionHeading
              eyebrow="PROJECT SCOPE"
              title="Limitations and scope"
              description="What this project includes — and what it does not claim to deliver."
            />
            <ul>
              {project.limitations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {/* NEXT STEPS */}
        <section className="cs-section cs-next-section">
          <SectionHeading
            eyebrow="LOOKING AHEAD"
            title="What could come next"
            description="Possible improvements and future directions."
          />

          <div className="cs-next-list">
            {project.nextSteps?.map((item, index) => (
              <div key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="cs-final-cta">
          <span className="cs-eyebrow">THANK YOU FOR EXPLORING</span>
          <h2>Interested in working together?</h2>
          <p>
            I'd love to connect, share ideas and create thoughtful digital
            experiences.
          </p>
          <a
            href="mailto:fathimasadeeka10@gmail.com"
            className="cs-primary-button"
          >
            Get in touch ↗
          </a>
        </section>

        <div className="cs-bottom-navigation">
          <Link to="/" className="cs-text-link">
            ← Back to all projects
          </Link>
        </div>
      </article>
    </CaseStudyLayout>
  );
}

export default function CaseStudyPage() {
  const { slug } = useParams();
  const project = caseStudies[slug];

  if (!project) {
    return (
      <div className="cs-not-found">
        <h1>Project not found</h1>
        <Link to="/">Return to portfolio</Link>
      </div>
    );
  }

  return <CaseStudy project={project} />;
}
