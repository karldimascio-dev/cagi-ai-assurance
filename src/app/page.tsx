import { DashboardCard } from "@/components/dashboard-card";
import { Header } from "@/components/header";
import { Sidebar } from "@/components/sidebar";

const findings = [
  {
    level: "High",
    title: "AI decision accountability is not formally assigned",
    reference: "ISO 42001 · Leadership and accountability",
  },
  {
    level: "Medium",
    title: "Evidence supporting model monitoring is incomplete",
    reference: "ISO 42001 · Performance evaluation",
  },
  {
    level: "Medium",
    title: "Third-party AI supplier controls require review",
    reference: "ISO 42001 · Supplier relationships",
  },
];

export default function Home() {
  return (
    <main className="app-shell">
      <Sidebar />

      <section className="app-content">
        <Header />

        <div className="page-content">
          <section className="beta-banner">
            <div>
              <span className="beta-label">Public Beta</span>
              <strong>Early-access environment</strong>
              <p>
                This platform is under active development. Do not submit
                confidential, personal or commercially sensitive information.
              </p>
            </div>

            <a href="mailto:karl.dimascio@thecagi.com">Provide feedback</a>
          </section>

          <section className="page-heading">
            <div>
              <p className="eyebrow">Thursday, 24 July 2026</p>
              <h2>Governance overview</h2>
              <p>
                Monitor assessment progress, evidence quality and priority
                governance actions.
              </p>
            </div>

            <button className="primary-button" type="button">
              <span>+</span>
              New assessment
            </button>
          </section>

          <section className="dashboard-grid">
            <DashboardCard
              title="Overall readiness"
              value="62%"
              detail="Developing maturity"
              trend="+8%"
              accent="teal"
            />

            <DashboardCard
              title="Assessment progress"
              value="18 / 27"
              detail="Questions completed"
              trend="67%"
              accent="blue"
            />

            <DashboardCard
              title="Open findings"
              value="4"
              detail="One high-priority finding"
              accent="red"
            />

            <DashboardCard
              title="Evidence coverage"
              value="71%"
              detail="12 items accepted"
              trend="+5%"
              accent="amber"
            />
          </section>

          <section className="dashboard-main-grid">
            <article className="panel assessment-panel">
              <div className="panel-header">
                <div>
                  <p className="eyebrow">Current assessment</p>
                  <h3>ISO/IEC 42001 Readiness Review</h3>
                </div>

                <span className="status-pill">In progress</span>
              </div>

              <p className="panel-description">
                Initial organisational readiness review covering governance,
                risk management, accountability, controls and performance
                evaluation.
              </p>

              <div className="progress-summary">
                <div>
                  <span>Overall completion</span>
                  <strong>67%</strong>
                </div>

                <div className="progress-track">
                  <span style={{ width: "67%" }} />
                </div>
              </div>

              <div className="assessment-sections">
                <div>
                  <span className="section-status complete">✓</span>

                  <div>
                    <strong>Organisation context</strong>
                    <small>5 of 5 questions complete</small>
                  </div>
                </div>

                <div>
                  <span className="section-status active">2</span>

                  <div>
                    <strong>Leadership and accountability</strong>
                    <small>4 of 6 questions complete</small>
                  </div>
                </div>

                <div>
                  <span className="section-status">3</span>

                  <div>
                    <strong>Risk and impact management</strong>
                    <small>5 of 8 questions complete</small>
                  </div>
                </div>

                <div>
                  <span className="section-status">4</span>

                  <div>
                    <strong>Monitoring and improvement</strong>
                    <small>4 of 8 questions complete</small>
                  </div>
                </div>
              </div>

              <button className="secondary-button" type="button">
                Continue assessment
                <span>→</span>
              </button>
            </article>

            <article className="panel score-panel">
              <div className="panel-header">
                <div>
                  <p className="eyebrow">Maturity profile</p>
                  <h3>Current governance position</h3>
                </div>
              </div>

              <div className="score-display">
                <div className="score-ring">
                  <span>2.8</span>
                  <small>of 5.0</small>
                </div>

                <div className="score-copy">
                  <strong>Developing</strong>

                  <p>
                    Core governance activities exist but are not yet applied
                    consistently across the organisation.
                  </p>
                </div>
              </div>

              <div className="maturity-scale">
                <div>
                  <span>Governance</span>

                  <div>
                    <i style={{ width: "72%" }} />
                  </div>

                  <strong>3.6</strong>
                </div>

                <div>
                  <span>Risk</span>

                  <div>
                    <i style={{ width: "54%" }} />
                  </div>

                  <strong>2.7</strong>
                </div>

                <div>
                  <span>Evidence</span>

                  <div>
                    <i style={{ width: "58%" }} />
                  </div>

                  <strong>2.9</strong>
                </div>

                <div>
                  <span>Monitoring</span>

                  <div>
                    <i style={{ width: "42%" }} />
                  </div>

                  <strong>2.1</strong>
                </div>
              </div>
            </article>
          </section>

          <section className="dashboard-lower-grid">
            <article className="panel">
              <div className="panel-header">
                <div>
                  <p className="eyebrow">Risk view</p>
                  <h3>Priority findings</h3>
                </div>

                <button className="text-button" type="button">
                  View all
                </button>
              </div>

              <div className="findings-list">
                {findings.map((finding) => (
                  <div className="finding-row" key={finding.title}>
                    <span
                      className={`severity severity-${finding.level.toLowerCase()}`}
                    >
                      {finding.level}
                    </span>

                    <div>
                      <strong>{finding.title}</strong>
                      <small>{finding.reference}</small>
                    </div>

                    <button
                      type="button"
                      aria-label={`Open ${finding.title}`}
                    >
                      →
                    </button>
                  </div>
                ))}
              </div>
            </article>

            <article className="panel">
              <div className="panel-header">
                <div>
                  <p className="eyebrow">Workspace</p>
                  <h3>Quick actions</h3>
                </div>
              </div>

              <div className="quick-actions">
                <button type="button">
                  <span>01</span>

                  <div>
                    <strong>Continue assessment</strong>
                    <small>Return to the current ISO 42001 review</small>
                  </div>
                </button>

                <button type="button">
                  <span>02</span>

                  <div>
                    <strong>Review findings</strong>
                    <small>Examine open gaps and recommendations</small>
                  </div>
                </button>

                <button type="button">
                  <span>03</span>

                  <div>
                    <strong>Export report</strong>
                    <small>Generate a current readiness summary</small>
                  </div>
                </button>
              </div>
            </article>
          </section>

          <footer className="dashboard-footer">
            <span>
              CAGI AI Assurance supports readiness assessment and advisory
              review. It does not provide accredited certification.
            </span>

            <span>© 2026 CAGI</span>
          </footer>
        </div>
      </section>
    </main>
  );
}