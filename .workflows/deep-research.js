export const meta = {
  name: 'casper-deep-research',
  description: 'Exhaustive multi-agent web research on one Casper Buildathon domain → writes a grounded knowledge-base markdown file',
  phases: [
    { title: 'Plan', detail: 'one agent decomposes the domain into 24+ non-overlapping research sub-questions' },
    { title: 'Research', detail: '24+ agents each web-research one sub-question with mandatory source citations' },
    { title: 'Synthesize', detail: 'one agent writes the knowledge-base file and returns a compact abstract' },
  ],
}

// ---- args -------------------------------------------------------------
// NOTE: the harness delivers `args` as a JSON STRING, so parse it.
let a = args || {}
if (typeof a === 'string') { try { a = JSON.parse(a) } catch (e) { a = {} } }
const domain = a.domain || 'Unknown domain'
const title = a.title || domain
const slug = a.slug || 'unknown'
const angles = a.angles || []
const context = a.context || ''
const seeds = a.seeds || []
const outputFile = a.outputFile || `/Users/danish/casper/knowledge-base/${slug}.md`
const targetSubs = a.targetSubs || 24

// ---- schemas ----------------------------------------------------------
const PLAN_SCHEMA = {
  type: 'object', additionalProperties: false,
  properties: {
    subquestions: {
      type: 'array', minItems: 22, maxItems: 32,
      items: {
        type: 'object', additionalProperties: false,
        properties: {
          key: { type: 'string', description: 'short kebab-case slug' },
          question: { type: 'string', description: 'a specific, answerable research question' },
          why_it_matters_for_winning: { type: 'string' },
          seeds: { type: 'array', items: { type: 'string' } },
        },
        required: ['key', 'question', 'why_it_matters_for_winning'],
      },
    },
  },
  required: ['subquestions'],
}

const FINDINGS_SCHEMA = {
  type: 'object', additionalProperties: false,
  properties: {
    subtopic: { type: 'string' },
    summary: { type: 'string', description: 'dense 4-8 sentence synthesis of what was actually found via web tools' },
    facts: {
      type: 'array', minItems: 3,
      items: {
        type: 'object', additionalProperties: false,
        properties: {
          claim: { type: 'string' },
          source_url: { type: 'string' },
          confidence: { type: 'string', enum: ['high', 'medium', 'low', 'unverified'] },
        },
        required: ['claim', 'source_url', 'confidence'],
      },
    },
    winning_implications: { type: 'array', items: { type: 'string' }, description: 'how this concretely helps win the Casper Buildathon' },
    open_questions: { type: 'array', items: { type: 'string' } },
  },
  required: ['subtopic', 'summary', 'facts', 'winning_implications'],
}

const ABSTRACT_SCHEMA = {
  type: 'object', additionalProperties: false,
  properties: {
    file_written: { type: 'string' },
    word_count: { type: 'number' },
    citations_count: { type: 'number' },
    top_insights: { type: 'array', minItems: 3, items: { type: 'string' } },
    winning_angles: { type: 'array', items: { type: 'string' } },
  },
  required: ['file_written', 'top_insights', 'winning_angles'],
}

// ---- prompts ----------------------------------------------------------
const WEB_TOOLS = `You MUST ground every claim in live web research. Load web tools first by calling ToolSearch with query "select:mcp__90d0928a-74a9-42f5-ac8d-072e46da7923__search,mcp__90d0928a-74a9-42f5-ac8d-072e46da7923__fetch_content,WebSearch,WebFetch". Prefer the TinyFish search + fetch_content tools (free, token-efficient). Use WebSearch/WebFetch as fallback. Do real searches and fetch real pages. NEVER fabricate a URL or a fact. If you cannot verify something, mark its confidence "unverified" and say so. Every fact MUST carry a real source_url you actually retrieved.`

function planPrompt() {
  return `You are the lead research planner for a team trying to WIN the Casper Agentic Buildathon 2026 ($150,000 prize pool; Agentic AI + DeFi + RWA on the Casper Network; submissions due 2026-06-30; community voting via CSPR.fans + jury final round).

Your job: decompose the research domain below into ${targetSubs}+ SPECIFIC, NON-OVERLAPPING research sub-questions that, answered together, give an exhaustive, ground-truth picture of this domain AND a competitive edge for winning.

DOMAIN: ${domain}
TITLE: ${title}

MUST-COVER ANGLES (expand each into one or more concrete sub-questions, then add your own):
${angles.map((x, i) => `${i + 1}. ${x}`).join('\n')}

SHARED CONTEXT:
${context}

SEED URLS (distribute relevant ones into sub-question seeds):
${seeds.join('\n')}

Rules:
- Produce AT LEAST 22 sub-questions (aim for ${targetSubs}-30). Each must be distinct and independently researchable.
- Each sub-question must be answerable from public web sources (docs, GitHub, blogs, X/Twitter, news, the DoraHacks pages).
- For each, give a one-line "why_it_matters_for_winning".
- Attach 1-3 seed URLs where you can predict a useful source. Return ONLY the structured object.`
}

function researchPrompt(s) {
  return `${WEB_TOOLS}

You are a specialist researcher for a team trying to WIN the Casper Agentic Buildathon 2026. Research EXACTLY this sub-question, deeply and factually:

SUB-QUESTION: ${s.question}
SUBTOPIC KEY: ${s.key}
WHY IT MATTERS: ${s.why_it_matters_for_winning || ''}

DOMAIN CONTEXT: ${domain}
SHARED CONTEXT: ${context}
SEED URLS (start here, then branch out — fetch the actual pages):
${(s.seeds && s.seeds.length ? s.seeds : seeds).slice(0, 6).join('\n')}

Do MULTIPLE searches and fetch MULTIPLE real pages. Extract concrete, specific, current facts (numbers, API shapes, version numbers, names, dates, code patterns, costs, deadlines, partner motives). Capture exact endpoint URLs / package names / function names where relevant.

Return the structured findings object: a dense 'summary', at least 3 'facts' each with a REAL source_url and a confidence level, 'winning_implications' (how this helps us win), and any 'open_questions'. Be specific and technical, not generic.`
}

function synthPrompt(findings) {
  return `You are the knowledge synthesizer. You have ${findings.length} structured research bundles about the domain "${domain}" for a team trying to WIN the Casper Agentic Buildathon 2026.

Your tasks, in order:
1. Synthesize ALL bundles into ONE comprehensive, well-organized markdown knowledge-base document. Preserve specific facts, numbers, endpoints, package names, and source URLs. De-duplicate. Resolve contradictions (note them if unresolved). Keep it dense and technical — this is a permanent reference the team will reuse instead of re-researching.
2. Use the Write tool to write that document to the ABSOLUTE path: ${outputFile}
3. Return the structured abstract.

Use EXACTLY this markdown structure for the file:

---
title: ${title}
slug: ${slug}
last_researched: 2026-06-21
status: complete
---

# ${title}

## TL;DR — Why this matters for winning
(5-10 bullet points: the most decision-relevant takeaways for winning the buildathon)

## Key Findings
(organized by subtopic with ### headers; dense prose + bullets; keep concrete facts and numbers)

## Ground-Truth Facts & Sources
(a markdown table: | # | Claim | Source URL | Confidence |  — include the most important verified facts)

## Winning Implications
(concrete, actionable: how a competing team should use this to score on the judging criteria, community voting, or partner interests)

## Open Questions / To Verify Later
(bullets)

## Sources
(deduplicated list of every real URL used, as markdown links)

---

Here are the research bundles (JSON):
${JSON.stringify(findings).slice(0, 120000)}

After writing the file, return the abstract object (file_written = the path you wrote, plus top_insights and winning_angles).`
}

// ---- run --------------------------------------------------------------
log(`Domain: ${domain} → ${outputFile}`)

phase('Plan')
const plan = await agent(planPrompt(), { label: `plan:${slug}`, phase: 'Plan', schema: PLAN_SCHEMA, agentType: 'general-purpose' })
let subs = (plan && plan.subquestions ? plan.subquestions : []).slice(0, 30)

// safety net: guarantee a real swarm even if planning under-delivers
if (subs.length < 20) {
  const pad = angles.map((ang, i) => ({ key: `angle-${i}`, question: ang, why_it_matters_for_winning: 'core angle', seeds }))
  for (const p of pad) { if (subs.length >= 22) break; subs.push(p) }
}
log(`Planned ${subs.length} sub-questions → fanning out research swarm`)

phase('Research')
const findings = (await parallel(subs.map((s, i) =>
  () => agent(researchPrompt(s), { label: `research:${s.key || i}`, phase: 'Research', schema: FINDINGS_SCHEMA, agentType: 'general-purpose' })
))).filter(Boolean)
log(`Research complete: ${findings.length}/${subs.length} bundles returned`)

phase('Synthesize')
const abstract = await agent(synthPrompt(findings), { label: `synthesize:${slug}`, phase: 'Synthesize', schema: ABSTRACT_SCHEMA, agentType: 'general-purpose' })

return { domain, slug, outputFile, plannedSubs: subs.length, findings: findings.length, abstract }
