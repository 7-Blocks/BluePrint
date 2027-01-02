import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Article bodies, keyed by blog slug. Content is written as semantic markup
 * (headings, paragraphs, lists, links, figures) and styled by the article
 * layout wrapper.
 */
export const BLOG_CONTENT: Record<string, ReactNode> = {
  "planning-before-development": (
    <>
      <p>
        Most software projects do not fail because the team could not write the
        code. They fail because nobody agreed on what the code was supposed to
        do. A feature that was described in a single sentence during a sales
        call quietly becomes three weeks of work, two rewrites, and an awkward
        conversation about the invoice.
      </p>
      <p>
        Planning before development is not bureaucracy. It is the cheapest
        opportunity you will ever get to change your mind about what you are
        building.
      </p>

      <h2>Unclear requirements are the most expensive bug in software</h2>
      <p>
        When requirements stay vague, every decision gets made twice: once in
        the developer&apos;s head while building, and again when the client sees
        the result and says &ldquo;that is not what I meant&rdquo;. The cost of a
        misunderstanding grows with every day it stays hidden. A missing detail
        on day one is a conversation; on week six it is a rewrite.
      </p>
      <p>The most common symptoms of unclear requirements look like this:</p>
      <ul>
        <li>
          <strong>Rework:</strong> screens are rebuilt because the real workflow
          was never written down.
        </li>
        <li>
          <strong>Missed deadlines:</strong> hidden features surface during
          development, so estimates built on guesses collapse.
        </li>
        <li>
          <strong>Scope creep:</strong> &ldquo;small additions&rdquo; arrive one
          message at a time until the project no longer resembles the original
          quote.
        </li>
        <li>
          <strong>Budget overruns:</strong> every ambiguity becomes unbillable
          hours for someone.
        </li>
        <li>
          <strong>Broken trust:</strong> the client feels ignored and the
          developer feels ambushed, even when both sides acted in good faith.
        </li>
      </ul>

      <h2>Why planning before coding matters</h2>
      <p>
        Code is the most rigid place to store a decision. Once a feature is
        built, changing direction means deleting work. A written plan, by
        contrast, is cheap to edit: you can move a feature, merge two pages, or
        drop a role in a few minutes and nobody has lost a week of engineering
        time.
      </p>
      <p>
        Planning also forces the vague parts into the open. Writing down what a
        project needs answers questions that are uncomfortable later and obvious
        now:
      </p>
      <ul>
        <li>Which pages actually exist, and what does each one do?</li>
        <li>Who are the users, and what is each of them allowed to see?</li>
        <li>What connects to what — sign-up to onboarding, checkout to email?</li>
        <li>What is explicitly out of scope for this version?</li>
      </ul>
      <blockquote>
        <p>
          A plan is not a promise that nothing will change. It is a shared
          reference you can point at when something does.
        </p>
      </blockquote>

      <h2>How proper project scoping saves time and resources</h2>
      <p>
        Scoping is the act of turning an open-ended idea into a bounded piece of
        work. Done well, it gives you three things: a realistic estimate, a
        clear definition of done, and a defensible answer when new requests
        arrive.
      </p>
      <ol>
        <li>
          <strong>List the pieces before you price them.</strong> Break the
          product into pages, features, and workflows so the size of the work is
          visible instead of implied.
        </li>
        <li>
          <strong>Separate version one from later versions.</strong> Decide what
          ships first and park the rest. Most projects fail because version one
          quietly contains version three.
        </li>
        <li>
          <strong>Agree on the definition of done.</strong> A feature is
          finished when the agreed behaviour works for the agreed role — not
          when someone feels it looks right.
        </li>
        <li>
          <strong>Estimate against the plan, not the pitch.</strong> Estimates
          built on a structured scope hold up far better than estimates built on
          optimism.
        </li>
        <li>
          <strong>Keep the plan versioned.</strong> When scope changes, compare
          the new version with the approved one, so the cost of the change is
          obvious to everyone involved.
        </li>
      </ol>

      <figure>
        <img
          src="/blog/planning-before-development.svg"
          alt="Project plan board with a completed requirements checklist next to a phased development timeline"
          width={1200}
          height={630}
          loading="lazy"
        />
        <figcaption>
          A structured plan turns scattered expectations into a checklist and a
          sequence of work.
        </figcaption>
      </figure>

      <h2>How Blueprint turns a project idea into a clear plan</h2>
      <p>
        Blueprint exists for exactly this gap between &ldquo;we want an app&rdquo;
        and &ldquo;here is what we are building first&rdquo;. You describe the
        idea in plain language, and Blueprint helps you shape it into pages,
        features, roles, and workflows that you can review in one place.
      </p>
      <p>
        From there, you can{" "}
        <Link href="/features">explore the workflow tools</Link>, map how
        screens connect, share a link with your client, collect feedback on the
        exact feature it relates to, and confirm the scope together before
        development starts.
      </p>
      <p>
        The result is not another document nobody reads. It is a single source
        of truth that a founder, a client, and a developer can all open at the
        same time and understand.
      </p>

      <h2>Start with the plan, not the code</h2>
      <p>
        If you are about to build something new, spend an hour before you spend
        a sprint. Write down the pages, the users, the features, and the things
        you are deliberately leaving out. You will either confirm your idea is
        simpler than you thought, or find the problem while it is still cheap to
        fix.
      </p>
      <p>
        Ready to structure your next project?{" "}
        <Link href="/signup">Start planning for free</Link> and turn your idea
        into a blueprint.
      </p>
    </>
  ),

  "from-idea-to-execution": (
    <>
      <p>
        Every software product starts as a sentence: an idea someone repeats in
        meetings until it sounds obvious. The hard part is not having the idea.
        It is converting that sentence into a project a developer can pick up on
        Monday morning without asking fifty questions.
      </p>
      <p>
        This is the path from idea to execution, in the order you should
        actually do it.
      </p>

      <h2>1. Understand the idea before you validate it</h2>
      <p>
        Before testing anything, write the idea down in one paragraph that
        describes three things: who has the problem, what they do today, and what
        your product lets them do instead. If you cannot write that paragraph,
        you are not ready to build — and you have just saved yourself a demo
        that nobody asked for.
      </p>
      <p>
        Then validate it with the cheapest evidence you can find: conversations
        with people who have the problem, a landing page that describes the
        promise, or a manual version of the workflow delivered by hand.
      </p>

      <h2>2. Identify your target users and their problems</h2>
      <p>
        A product that is for everyone is scoped for nobody. Name the roles that
        will actually touch your software, and for each one write down what they
        are trying to achieve and what gets in their way.
      </p>
      <ul>
        <li>
          <strong>Primary users:</strong> the people who live in the product
          every day.
        </li>
        <li>
          <strong>Secondary users:</strong> people who sign in occasionally —
          managers, reviewers, accountants, support staff.
        </li>
        <li>
          <strong>Administrators:</strong> whoever configures the workspace and
          grants access.
        </li>
      </ul>
      <p>
        Each role you add changes what your product needs. Being explicit about
        them early stops permissions, dashboards, and notifications from being
        invented mid-sprint.
      </p>

      <h2>3. Define features, requirements, and scope</h2>
      <p>
        This is where most ideas stay ideas. Features are the capabilities your
        users get. Requirements describe how those features behave. Scope is the
        line you draw around the set you are building now.
      </p>
      <p>A simple structure that works:</p>
      <ol>
        <li>
          <strong>Pages and screens:</strong> what exists, and what happens on
          each.
        </li>
        <li>
          <strong>Features per page:</strong> forms, lists, filters, uploads,
          notifications.
        </li>
        <li>
          <strong>Workflows:</strong> the paths users take — sign up to first
          project, invite a teammate, approve a request.
        </li>
        <li>
          <strong>Out of scope:</strong> the ideas you are deliberately parking,
          written down so they stop resurfacing as &ldquo;obviously
          included&rdquo;.
        </li>
      </ol>
      <p>
        If a feature cannot be described as something a specific role does on a
        specific screen, it is not a feature yet — it is a wish.
      </p>

      <h2>4. Break the idea into structured development steps</h2>
      <p>
        Once the scope is visible, sequence it. Group work into milestones that
        each produce something reviewable, and put the risky or unknown pieces
        first. A workable order for most products:
      </p>
      <ul>
        <li>
          <strong>Foundation:</strong> authentication, data model, core layout.
        </li>
        <li>
          <strong>Core loop:</strong> the single workflow that makes the product
          worth using.
        </li>
        <li>
          <strong>Supporting features:</strong> settings, invitations,
          notifications, exports.
        </li>
        <li>
          <strong>Polish:</strong> empty states, error handling, accessibility,
          performance.
        </li>
      </ul>
      <p>
        Each milestone becomes a review point. Instead of one long silent build
        ending in a big reveal, you get a series of small decisions you can
        correct while they are still cheap.
      </p>

      <figure>
        <img
          src="/blog/idea-to-execution-blueprint.svg"
          alt="An idea node branching into feature cards and a milestone timeline to form a project blueprint"
          width={1200}
          height={630}
          loading="lazy"
        />
        <figcaption>
          One idea becomes a map of features and a sequence of milestones.
        </figcaption>
      </figure>

      <h2>5. How Blueprint simplifies the process</h2>
      <p>
        Doing the steps above in a spreadsheet or a long document is possible —
        and it is where most teams quietly give up. Blueprint gives the process a
        home:
      </p>
      <ul>
        <li>
          <strong>Describe your idea</strong> in plain English and get a first
          draft of pages, features, and roles to react to.
        </li>
        <li>
          <strong>Refine the scope</strong> by editing, merging, and removing
          pieces until it matches what you are really building.
        </li>
        <li>
          <strong>Map the experience</strong> so you can see how screens and
          workflows connect on one canvas.
        </li>
        <li>
          <strong>Share and approve</strong> a client-friendly version so
          everyone confirms the same scope before work begins.
        </li>
      </ul>
      <p>
        You can{" "}
        <Link href="/features">see the full feature set here</Link> or read our
        guide on{" "}
        <Link href="/blog/planning-before-development">
          why planning before development matters
        </Link>
        .
      </p>

      <h2>Execution gets easier when the plan is clear</h2>
      <p>
        Ideas do not fail at the moment of inspiration. They fail in the gap
        between a convincing pitch and a concrete list of things to build.
        Closing that gap is the entire job of a blueprint — and it is the
        difference between a project that starts with confidence and one that
        starts with a guess.
      </p>
      <p>
        <Link href="/signup">
          Turn your idea into a structured plan with Blueprint
        </Link>{" "}
        — it takes a few minutes, not a quarter.
      </p>
    </>
  ),

  "clear-software-requirements": (
    <>
      <p>
        A software requirement is a statement of what the product must do, for
        whom, and under what conditions. When those statements are clear,
        projects move. When they are vague, teams spend their time re-deciding
        the same questions.
      </p>

      <h2>What are software requirements?</h2>
      <p>
        Requirements are the agreed description of a system&apos;s behaviour.
        They are not a design, and they are not a technical specification —
        they are the shared understanding that both a client and a developer can
        point to and say &ldquo;yes, that is what we agreed&rdquo;.
      </p>
      <p>Good requirements are:</p>
      <ul>
        <li>
          <strong>Specific:</strong> they describe behaviour, not intentions.
        </li>
        <li>
          <strong>Testable:</strong> you can tell whether the requirement is met.
        </li>
        <li>
          <strong>Scoped:</strong> they belong to a page, feature, or workflow.
        </li>
        <li>
          <strong>Readable:</strong> a non-technical stakeholder understands
          them.
        </li>
      </ul>

      <h2>Functional and non-functional requirements</h2>
      <p>
        Most requirement lists focus only on the first category. Both matter.
      </p>
      <h3>Functional requirements</h3>
      <p>These describe what the system does:</p>
      <ul>
        <li>Users can sign in with email and Google.</li>
        <li>A project owner can invite a client by email.</li>
        <li>An approved scope can be downloaded as a PDF.</li>
        <li>Comments are attached to a specific feature.</li>
      </ul>
      <h3>Non-functional requirements</h3>
      <p>These describe how well the system must do it:</p>
      <ul>
        <li>
          <strong>Performance:</strong> pages load in under two seconds on a
          mid-range phone.
        </li>
        <li>
          <strong>Security:</strong> only workspace members can view project
          data.
        </li>
        <li>
          <strong>Reliability:</strong> edits survive a browser refresh.
        </li>
        <li>
          <strong>Accessibility:</strong> keyboard navigation works across the
          primary flows.
        </li>
        <li>
          <strong>Scalability:</strong> the plan still loads with 200 pages in
          it.
        </li>
      </ul>
      <p>
        Non-functional requirements are usually the reason a product feels
        good — and the reason they are forgotten until late, when they are
        expensive.
      </p>

      <h2>The communication gaps that derail projects</h2>
      <p>
        Misunderstandings rarely come from bad intent. They come from two people
        holding different pictures of the same sentence. The usual suspects:
      </p>
      <ul>
        <li>
          <strong>Different vocabulary.</strong> &ldquo;Dashboard&rdquo; means a
          summary page to one person and an analytics tool to another.
        </li>
        <li>
          <strong>Assumed context.</strong> The client knows the business rules
          so well that they never write them down.
        </li>
        <li>
          <strong>Verbal agreements.</strong> Decisions made on a call are
          remembered differently by everyone who heard them.
        </li>
        <li>
          <strong>Feedback by screenshot.</strong> A comment on a screenshot
          loses which page, role, or version it applied to.
        </li>
        <li>
          <strong>Silence as approval.</strong> Nobody objected, so everyone
          assumes agreement — until delivery.
        </li>
      </ul>

      <figure>
        <img
          src="/blog/clear-software-requirements.svg"
          alt="A structured requirements document shared between a client chat bubble and a developer chat bubble"
          width={1200}
          height={630}
          loading="lazy"
        />
        <figcaption>
          Structured requirements give the client and the developer the same
          reference.
        </figcaption>
      </figure>

      <h2>How unclear requirements lead to scope creep</h2>
      <p>
        Scope creep is rarely a single dramatic request. It is a series of
        reasonable-sounding additions that arrive because the original boundary
        was never written down. Without a baseline, there is nothing to compare a
        request against, so every change feels like a clarification rather than a
        change.
      </p>
      <p>The downstream effects are predictable:</p>
      <ul>
        <li>Estimates become unreliable, because the list of work keeps moving.</li>
        <li>Developers rebuild finished features to match new interpretations.</li>
        <li>Testing never reaches a stable target.</li>
        <li>Timelines slip and the conversation turns to blame instead of scope.</li>
      </ul>
      <p>
        The fix is unglamorous: write the scope down, version it, and compare
        requests to it. A change is fine — it just has to be visible as a
        change.
      </p>

      <h2>How structured requirements improve collaboration and execution</h2>
      <p>
        When requirements are organised by page, feature, and role, three things
        happen. Clients can review the plan without learning a technical tool.
        Developers can estimate against a stable list. And feedback lands on the
        exact item it belongs to instead of in a chat thread from three weeks
        ago.
      </p>
      <p>
        That structure also makes approvals meaningful. Instead of approving a
        feeling, both sides confirm a specific version of a specific scope — and
        when the scope evolves,{" "}
        <Link href="/features">version history and approval</Link> keep the trail
        intact.
      </p>
      <p>
        If you want to go deeper on the planning side, read{" "}
        <Link href="/blog/planning-before-development">
          why every software project needs proper planning
        </Link>{" "}
        and{" "}
        <Link href="/blog/from-idea-to-execution">
          how to turn an idea into a blueprint
        </Link>
        .
      </p>

      <h2>Clarity is a deliverable</h2>
      <p>
        Clear requirements are not paperwork that happens before the real work.
        They are the artefact that makes the real work possible: fewer rebuilds,
        fewer surprises, and a definition of done that both sides accept.
      </p>
      <p>
        <Link href="/signup">
          Start your next project with clear, structured requirements
        </Link>{" "}
        in Blueprint — or{" "}
        <Link href="/contact">talk to us</Link> if you would like a walkthrough.
      </p>
    </>
  ),
};
