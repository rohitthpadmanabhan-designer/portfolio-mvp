import { ClosingStatement } from "@/components/closing-statement"

export function PmsUsingContextMachines() {
  return (
    <article className="writing-article">
      <header className="writing-article-head">
        <h1>PMs using context machines</h1>
        <p className="writing-article-meta">
          <span>5 mins Read</span>
          <span>Sep 10 2026</span>
        </p>
      </header>
      <div className="writing-article-body">
        <div className="writing-article-sections">
          <div id="intro" className="writing-article-copy">
            <div className="writing-prose">
              <p>
                <a href="https://figr.design/" target="_blank" rel="noreferrer">
                  Figr’s
                </a>{" "}
                Context Pod gets an important part of the problem right: it lets a team bring screens, files, websites
                and written notes into one place so the agent can begin with the product’s actual context.
              </p>
              <p className="writing-break">My first instinct was that Context Pod needed a built-in Markdown editor.</p>
              <p className="writing-break">
                That turned out to be the shallow observation. <strong>Figr already has an in-product note editor.</strong>
              </p>
              <p className="writing-break">The more interesting question appeared after I saved a note as a source:</p>
            </div>
            <p className="writing-quote">What happens after the context is added—and the product changes?</p>
          </div>
          <figure className="writing-article-figure">
            <img
              src="/assets/thoughts/writing/figr-context-pod.png"
              alt="Figr Context Pod for Dorp.cc, with canvases, project instructions, and sources"
              width={1200}
              height={675}
            />
          </figure>
          <div className="writing-article-stack">
            <div id="work-splits">
              <h2>the work splits in two</h2>
              <div className="writing-prose">
                <p>There are two different jobs hiding inside “context management.”</p>
                <p className="writing-break writing-quote">1. Collecting context</p>
                <p className="writing-break">
                  Capture screens. Upload documents. Add links. Write notes. Give the agent more material to reason from.
                </p>
                <p className="writing-break writing-quote">2. Maintaining product truth</p>
                <p className="writing-break">
                  Know which decision is current. Understand what has been superseded. Resolve contradictions. See who owns
                  a source. Know which generated artefacts depend on it.
                </p>
                <p className="writing-break">
                  Figr already makes the first job feel approachable. The second job becomes increasingly important as a
                  Context Pod survives multiple product decisions.
                </p>
              </div>
            </div>
            <div id="what-observed">
              <h2>what I observed</h2>
              <div className="writing-prose">
                <p>In the workflow I tested, a saved note became a source that I could reopen or remove.</p>
                <p className="writing-break">
                  I couldn’t find an obvious way to revise that note, mark it as outdated, show that another document
                  superseded it, or see which outputs were relying on it.
                </p>
                <p className="writing-break">
                  That does not mean these capabilities do not exist elsewhere in Figr. It is only what was visible in the
                  flow I used.
                </p>
                <p className="writing-break">But the interaction surfaced a larger agentic UX question.</p>
              </div>
            </div>
            <figure className="writing-article-figure writing-article-figure-light">
              <img
                src="/assets/thoughts/writing/product-content-changes.png"
                alt="Diagram of product context changing across January, March, and April without a current source of truth"
                width={1200}
                height={675}
              />
            </figure>
            <div id="missing-context">
              <h2>the problem isn’t missing context</h2>
              <div className="writing-prose">
                <p>Imagine a team adds three individually valid sources:</p>
                <ul>
                  <li>January PRD: work email is required</li>
                  <li>March product decision: personal email should be allowed</li>
                  <li>April shipped flow: both are accepted</li>
                </ul>
                <p>Nothing here is necessarily wrong.</p>
                <p className="writing-break">
                  The problem is that the documents carry different levels of authority. A teammate may understand the
                  history because they attended the discussions. An agent only sees available context and must infer which
                  source represents the current product.
                </p>
                <p className="writing-break">
                  More context can therefore create a stranger failure mode: an output that is well-grounded, coherent and
                  still based on the wrong truth.
                </p>
              </div>
            </div>
            <div id="agentic-products">
              <h2>why this matters for agentic products</h2>
              <div className="writing-prose">
                <p>Traditional software retrieves information.</p>
                <p className="writing-break">An agent uses that information to make decisions and produce new work.</p>
                <p className="writing-break">That changes the responsibility of the context layer. It cannot only answer:</p>
                <p className="writing-break writing-quote">“What material is available?”</p>
                <p className="writing-break">
                  It eventually needs to help answer: “What should the agent currently believe?”
                </p>
                <p>This is where context starts looking less like a folder and more like a product model.</p>
                <p className="writing-break">The useful signals may be surprisingly small:</p>
                <p className="writing-break writing-emphasis">Current— this source represents the active decision</p>
                <p className="writing-emphasis">Superseded by — use the newer decision instead</p>
                <p className="writing-emphasis">Owner — this person or team can resolve ambiguity</p>
                <p className="writing-emphasis">Conflict — two sources disagree on a consequential fact</p>
                <p className="writing-emphasis">Affected outputs — these canvases or artefacts used this assumption</p>
                <p className="writing-break">
                  The interaction does not need to become a document-management system. The value is making authority
                  visible enough that the human and agent can reason together.
                </p>
              </div>
            </div>
            <div id="product-question">
              <h2>the product question</h2>
              <div className="writing-prose">
                <p>Context Pod already helps Figr understand more about a product.</p>
                <p className="writing-break">
                  The question I’m left with is whether its longer-term value is primarily in holding more material or in
                  maintaining a trustworthy model of what the product currently is.
                </p>
                <p className="writing-break">That second direction could create a meaningful loop:</p>
                <p className="writing-break writing-quote">
                  A product decision changes → Figr identifies the affected context → the team confirms the new truth →
                  dependent work can be reviewed.
                </p>
                <p className="writing-break">
                  The human still controls the decision. The agent makes its consequences visible.
                </p>
              </div>
            </div>
            <div id="short-version">
              <h2>the short version</h2>
              <div className="writing-prose">
                <p>Adding context is not the hard part for long.</p>
                <p className="writing-break">Keeping it current, authoritative and safe to act on is.</p>
                <p className="writing-break">
                  I’d be curious how the Figr team thinks about this today:{" "}
                  <span className="writing-emphasis">
                    when sources inside a Context Pod disagree or age, how should the product decide what the agent should
                    trust?
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
        <ClosingStatement />
      </div>
    </article>
  )
}
