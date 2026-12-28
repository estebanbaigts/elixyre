import type { CaseStudy } from './types';

/** Case studies in English. Sources and open points: see fr.ts. */
export const workEn: CaseStudy[] = [
  {
    slug: 'agentops',
    name: 'AgentOps',
    nature: 'personal',
    title: 'Know what an agent did, what it cost and why it failed.',
    summary: 'Understand what an agent did, and what it cost.',
    meta: {
      title: 'AgentOps, AI agent observability: case study | Elixyre',
      description:
        'Case study: LLM traces, cost, encryption and tenant isolation in an observability platform for AI agents. FastAPI, PostgreSQL, Celery and a Python SDK.',
    },
    facts: [
      { label: 'Nature', value: 'Personal project, public code' },
      { label: 'Role', value: 'Design and development' },
      { label: 'Status', value: 'Backend and SDK built, interface to come' },
    ],
    links: [{ label: 'Read the code', href: 'https://github.com/estebanbaigts/AgentsOPS' }],
    context: [
      'An agent chains model calls, tools and retries. When it fails, ordinary logs show the final error and rarely the step that caused it.',
      'AgentOps records every run as a trace: what called what, in which order, with what result, how long it took and what it cost.',
    ],
    problem: 'Record everything needed to understand a run, without exposing confidential data or slowing the agent down.',
    approach: [
      'A Python SDK instruments the agent in a few lines. It redacts secrets before anything is sent, queues the data and ships it from a separate thread.',
      'The backend receives batches, merges events, computes cost and encrypts payloads. It can also run declarative workflows with timeouts, retries and quotas.',
    ],
    architecture: {
      label:
        'Your agent, instrumented by the Python SDK, sends traces to a FastAPI service that authenticates, redacts and rate-limits requests. The API writes to PostgreSQL and uses Redis. A Celery worker runs workflows and cleans up abandoned runs.',
      columns: [
        [{ title: 'Your agent', detail: 'Python SDK, local redaction' }],
        [{ title: 'FastAPI service', detail: 'Permissions, redaction, rate limits' }],
        [
          { title: 'PostgreSQL', detail: 'Row-level isolation, encrypted payloads' },
          { title: 'Redis', detail: 'Queue and limits' },
        ],
        [{ title: 'Celery worker', detail: 'Workflows, abandoned runs' }],
      ],
    },
    decisions: [
      {
        choice: 'PostgreSQL for both traces and analytics',
        why: 'One datastore, transactions, and tenant isolation enforced by the database itself.',
        cost: 'analytics will slow down at very high volume. Partitioning is planned.',
      },
      {
        choice: 'Payloads encrypted with one key per tenant',
        why: 'What goes in and out of an agent is treated as confidential by default.',
        cost: 'no SQL search inside those payloads.',
      },
      {
        choice: 'Trace identifiers created by the SDK',
        why: 'An interrupted upload can be replayed without creating duplicates.',
        cost: 'precise merge rules when an event arrives in two parts.',
      },
      {
        choice: 'A modular monolith and one worker',
        why: 'One codebase, no duplicated logic, a local stack that is easy to run.',
        cost: 'it scales per process, not per module.',
      },
    ],
    difficulties: [
      {
        title: 'Observing without disturbing',
        text: 'SDK reviews uncovered a crash after a fork on macOS and a slow server able to hold up the sender. Each fix ships with a test that failed on the old code.',
      },
      {
        title: 'Two batches, one deadlock',
        text: 'Two simultaneous uploads could block each other and return an error. The whole transaction is now replayed, up to three times.',
      },
      {
        title: 'The right cost from partial data',
        text: 'The model is known when a call starts, the token count when it ends. The price is computed on the call as it will be merged, never on the event just received.',
      },
      {
        title: 'Secrets where nobody looks',
        text: 'An API key used as a field name slipped past redaction. Field names now go through the same detectors as values.',
      },
    ],
    results: [
      '1,650 automated tests for the backend and 248 for the SDK, published with the code.',
      'The SDK is tested against a live server, from sending a trace to reading it back through the API.',
      'Architecture, threat model and security reviews are documented in the repository.',
    ],
    limits: [
      'The web interface, evaluations and alerts are designed but not built yet.',
      'The platform has not been proven under production traffic.',
    ],
    stack: ['Python 3.12', 'FastAPI', 'Pydantic', 'SQLAlchemy', 'PostgreSQL 16', 'Redis', 'Celery', 'httpx', 'pytest'],
  },
  {
    slug: 'yumi',
    name: 'Yumi',
    nature: 'personal',
    title: 'A macOS assistant that asks before it acts, then checks.',
    summary: 'A macOS assistant that asks before it acts.',
    meta: {
      title: 'Yumi, a macOS agent with human approval: case study | Elixyre',
      description:
        'Case study: architecture of a native macOS agent in Swift 6. The model proposes a plan, code computes the risk, a person approves and the result is verified.',
    },
    facts: [
      { label: 'Nature', value: 'Personal project, public code' },
      { label: 'Role', value: 'Concept, design and development' },
      { label: 'Status', value: 'Free public alpha' },
    ],
    links: [
      { label: 'Visit the Yumi site', href: 'https://estebanbaigts.github.io/Yumi/' },
      { label: 'Read the code', href: 'https://github.com/estebanbaigts/Yumi' },
    ],
    context: [
      'Yumi lives in the Mac’s notch. Ask for a reminder, an event or a note in plain words, and it acts in your real applications.',
      'It also follows Claude Code sessions: when the agent asks for permission, you answer from the notch without switching windows.',
    ],
    problem: 'Models get things wrong sometimes. A bad answer must never become a bad action.',
    approach: [
      'The model only proposes a plan. Code checks that each tool exists and that its arguments are valid, then computes the risk.',
      'Every change shows exactly what will happen and waits for a click. After acting, Yumi reads the result back: if the reminder is not really there, the run fails and it says so.',
    ],
    architecture: {
      label:
        'The model turns the request into a plan. Yumi’s code validates the plan and computes the risk. A person approves. The tool acts, then a verifier checks the result.',
      columns: [
        [{ title: 'Request', detail: 'In plain words' }],
        [{ title: 'Model', detail: 'Proposes a plan' }],
        [{ title: 'Code', detail: 'Validates it, computes the risk' }],
        [{ title: 'Your approval', detail: 'A precise question that expires', gate: true }],
        [{ title: 'Tool', detail: 'Acts in the application' }],
        [{ title: 'Verification', detail: 'Reads the result back' }],
      ],
    },
    decisions: [
      {
        choice: 'Risk comes from code, never from the model',
        why: 'Each tool declares what it reads, creates or modifies. The model cannot lower that level.',
      },
      {
        choice: 'An action that writes is never retried on its own',
        why: 'A call that timed out may already have created the reminder. Running it again could duplicate it.',
        cost: 'some passing errors mean asking again.',
      },
      {
        choice: 'Writing outside the Mac always asks',
        why: 'Adding a task to Notion cannot be approved once and for all.',
        cost: 'one more click, on purpose.',
      },
      {
        choice: 'An interchangeable engine',
        why: 'Apple’s on-device model, Claude, OpenAI, Gemini, Ollama, or a simple mode without AI: the same checks apply to all of them.',
      },
    ],
    difficulties: [
      {
        title: 'Never blocking Claude Code',
        text: 'Yumi listens to its events over a local connection. If nobody answers in the notch, the question simply goes back to the terminal.',
      },
      {
        title: 'Working without an account or a server',
        text: 'Apple’s built-in model suits simple requests and is missing on some Macs. A mode without a model handles common requests, and offers buttons when it does not understand.',
      },
    ],
    results: [
      'A published, downloadable application, with its code under the MIT licence.',
      'Swift 6, with no third-party dependency.',
      'More than 1,100 automated tests in the repository.',
    ],
    limits: [
      'A single request cannot yet read and then act, as in “prepare my day”.',
      'The app has not been tested on Macs without a notch.',
      'Its first lines came from Coucou, an open source project by Louis Raillé. The app has since been rewritten.',
    ],
    stack: ['Swift 6', 'SwiftUI', 'AppKit', 'Apple Foundation Models', 'Claude', 'OpenAI', 'Gemini', 'Ollama'],
  },
  {
    slug: 'groupe-sos',
    name: 'Groupe SOS',
    nature: 'professional',
    title: 'Chatbots and AI agents for business teams.',
    summary: 'Chatbots and AI agents for business teams.',
    meta: {
      title: 'Groupe SOS, chatbots and AI agents in the enterprise | Elixyre',
      description:
        'Professional experience in AI engineering at Groupe SOS: chatbots, LLM agents and RAG in Python, connected to internal data and services, evaluated and deployed.',
    },
    facts: [
      { label: 'Nature', value: 'Professional experience' },
      { label: 'Role', value: 'AI engineering, within a team' },
    ],
    context: [
      'As part of an engineering team, I took part in designing, building and evolving AI solutions for the business needs of Groupe SOS, a French social enterprise group.',
    ],
    problem: 'An assistant is only useful if it reaches the right data and gives reliable answers.',
    approach: [
      'Conversational chatbots and agents suited to each use case, built in Python and connected to internal data and services through APIs.',
      'RAG gives the models their context. Evaluation and testing run from design through to release.',
    ],
    architecture: {
      label:
        'Simplified diagram: OpenAI and Anthropic models, Azure AI Services, MongoDB and PostgreSQL data and business services feed chatbots and agents built in Python, used by business teams.',
      columns: [
        [
          { title: 'Models', detail: 'OpenAI, Anthropic' },
          { title: 'Azure AI Services' },
          { title: 'Data', detail: 'MongoDB, PostgreSQL' },
          { title: 'Business services', detail: 'Through APIs' },
        ],
        [{ title: 'Chatbots and agents', detail: 'Python, RAG, evaluation' }],
        [{ title: 'Business teams' }],
      ],
    },
    delivered: [
      'Chatbots and AI assistants',
      'Agents suited to several business use cases',
      'LLM integration and document retrieval (RAG)',
      'Connections to systems and data through APIs',
      'Evaluation, testing and reliability work',
    ],
    results: ['More than 1,000 users of the chatbots and AI assistants.'],
    stack: ['Python', 'OpenAI', 'Anthropic', 'Azure AI Services', 'MongoDB', 'PostgreSQL', 'Docker', 'GitLab CI/CD'],
  },
  {
    slug: 'morning',
    name: 'Morning',
    nature: 'professional',
    title: 'Commission calculation, automated across four sources.',
    summary: 'Commission calculation, automated.',
    meta: {
      title: 'Morning, automating commission calculation | Elixyre',
      description:
        'Professional experience at Morning: automated commission calculation from Attio, Spendesk, Pivot and an internal data platform.',
    },
    facts: [
      { label: 'Nature', value: 'Professional experience' },
      { label: 'Field', value: 'Automation and systems integration' },
    ],
    context: ['Calculating and managing commissions relied on information spread across several business tools.'],
    problem: 'Applying the same rules every time to data spread across four sources.',
    approach: [
      'The system collects data from Attio, Spendesk, Pivot and an internal platform, applies the calculation rules, then exchanges results between the systems.',
    ],
    architecture: {
      label:
        'Simplified diagram: Attio, Spendesk, Pivot and an internal data platform feed the automation, which applies the rules and calculates the commissions.',
      columns: [
        [{ title: 'Attio' }, { title: 'Spendesk' }, { title: 'Pivot' }, { title: 'Internal data platform' }],
        [{ title: 'Automation', detail: 'Collection, rules, exchanges' }],
        [{ title: 'Calculated commissions' }],
      ],
    },
    delivered: [
      'Fully automated calculation',
      'Integrations with Attio, Spendesk and Pivot',
      'Connection to the internal data platform',
      'Automated exchanges between systems',
    ],
    results: ['More than 1,000 commissions processed by the automated system.'],
    stack: ['Attio', 'Spendesk', 'Pivot', 'API integrations'],
  },
];
