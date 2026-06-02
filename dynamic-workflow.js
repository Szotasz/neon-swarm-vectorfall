export const meta = {
  name: 'spaceship-game',
  description: 'Design, build, judge and polish a spectacular single-file HTML spaceship game',
  phases: [
    { title: 'Design', detail: '3 concepts in parallel → synthesize one strong design spec' },
    { title: 'Build', detail: '3 independent full implementations to candidate HTML files' },
    { title: 'Judge', detail: '3 lens-judges score all candidates → pick winner' },
    { title: 'Polish', detail: 'review → fix → verify loop, write final file' },
  ],
}

const BUILD_DIR = '/Users/szotaszabolcs/space-game-build'
const CANDS = [BUILD_DIR + '/candidate-1.html', BUILD_DIR + '/candidate-2.html', BUILD_DIR + '/candidate-3.html']
const FINAL = '/Users/szotaszabolcs/urhajos-jatek.html'

// ---------- Schemas ----------
const CONCEPT_SCHEMA = {
  type: 'object',
  properties: {
    title: { type: 'string' },
    genre: { type: 'string' },
    premise: { type: 'string' },
    coreLoop: { type: 'string' },
    keyMechanics: { type: 'array', items: { type: 'string' } },
    visualStyle: { type: 'string' },
    juice: { type: 'array', items: { type: 'string' } },
    whyFun: { type: 'string' },
  },
  required: ['title', 'genre', 'premise', 'coreLoop', 'keyMechanics', 'visualStyle'],
}

const SPEC_SCHEMA = {
  type: 'object',
  properties: {
    title: { type: 'string' },
    tagline: { type: 'string' },
    genre: { type: 'string' },
    premise: { type: 'string' },
    controls: { type: 'string' },
    coreLoop: { type: 'string' },
    mechanics: { type: 'array', items: { type: 'string' } },
    enemiesOrObstacles: { type: 'array', items: { type: 'string' } },
    powerups: { type: 'array', items: { type: 'string' } },
    progression: { type: 'string' },
    scoring: { type: 'string' },
    winLose: { type: 'string' },
    visualDirection: { type: 'string' },
    juiceChecklist: { type: 'array', items: { type: 'string' } },
    audioDirection: { type: 'string' },
    hud: { type: 'string' },
  },
  required: ['title', 'genre', 'premise', 'controls', 'coreLoop', 'mechanics', 'visualDirection', 'juiceChecklist'],
}

const BUILD_SCHEMA = {
  type: 'object',
  properties: {
    path: { type: 'string' },
    wrote: { type: 'boolean' },
    approxLines: { type: 'number' },
    summary: { type: 'string' },
    notableFeatures: { type: 'array', items: { type: 'string' } },
  },
  required: ['path', 'wrote', 'summary'],
}

const JUDGE_SCHEMA = {
  type: 'object',
  properties: {
    ranking: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          path: { type: 'string' },
          score: { type: 'number' },
          runsLikely: { type: 'boolean' },
          strengths: { type: 'array', items: { type: 'string' } },
          weaknesses: { type: 'array', items: { type: 'string' } },
        },
        required: ['path', 'score'],
      },
    },
    winnerPath: { type: 'string' },
    bestFeaturesToGraft: { type: 'array', items: { type: 'string' } },
  },
  required: ['ranking', 'winnerPath'],
}

const REVIEW_SCHEMA = {
  type: 'object',
  properties: {
    bugs: { type: 'array', items: { type: 'string' } },
    polish: { type: 'array', items: { type: 'string' } },
  },
  required: ['bugs', 'polish'],
}

const FIX_SCHEMA = {
  type: 'object',
  properties: {
    path: { type: 'string' },
    wrote: { type: 'boolean' },
    changelog: { type: 'array', items: { type: 'string' } },
  },
  required: ['path', 'wrote', 'changelog'],
}

const VERIFY_SCHEMA = {
  type: 'object',
  properties: {
    runsClean: { type: 'boolean' },
    criticalIssues: { type: 'array', items: { type: 'string' } },
    minorIssues: { type: 'array', items: { type: 'string' } },
    polishScore: { type: 'number' },
  },
  required: ['runsClean', 'criticalIssues'],
}

// ---------- Shared build requirements ----------
const HARD_REQS = `
HARD REQUIREMENTS (all candidates must satisfy these):
- ONE single self-contained .html file. NO external scripts, NO CDN, NO web fonts, NO network requests, NO asset files. It MUST run by double-clicking the file (file://) fully offline.
- Pure HTML + inline CSS + vanilla JavaScript. Rendering with Canvas 2D. Sound (if any) via the WebAudio API generated procedurally in code — no audio files.
- 60fps game loop using requestAnimationFrame with delta-time based movement (frame-rate independent).
- Responsive canvas: fill the window, handle resize, devicePixelRatio aware for crisp rendering.
- Complete game: animated start/title screen with instructions, live gameplay, pause (P or Esc), game-over screen with final score and a restart prompt (R or click). No dead ends.
- Keyboard controls AND mouse/touch where it makes sense. Show the controls on the start screen.
- The code must be COMPLETE and RUNNABLE. No TODOs, no placeholders, no "..." elisions, no undefined functions. Define everything you reference.
- Must be visually SPECTACULAR ("látványos"): parallax multi-layer starfield, glowing neon/additive particle effects, engine trails, screen shake on impacts, smooth juicy feedback, gradient nebula background, score popups, subtle CRT/vignette/bloom-ish layering. Cohesive color palette.
- Difficulty ramps over time. Persist a high score in localStorage (guard for unavailability).
- Hungarian UI text on screens (title, instructions, game over) is a nice touch but optional; gameplay clarity first.
`

const SELF_CHECK = `
Before writing, mentally simulate the first 10 seconds of play. Then after writing, re-scan your own file for: undefined variables/functions, typos in property names, missing closing braces/tags, division by zero, and event listeners that reference things before they exist. Fix them before finishing.
`

phase('Design')
log('Designing the game — generating 3 distinct spaceship concepts in parallel…')

const CONCEPT_ANGLES = [
  { key: 'arcade-shooter', angle: 'a fast, juicy arcade wave-shooter: dodge + shoot escalating enemy waves and a boss, weapon power-ups, combo multiplier. Think Galaga/Geometry-Wars energy with neon particle spectacle.' },
  { key: 'asteroid-survival', angle: 'a momentum/inertia survival roguelite: thrust + rotate physics through an ever-denser asteroid/debris field, collect energy, mine/blast rocks, survive as long as possible. Think Asteroids meets a vampire-survivor pull.' },
  { key: 'gravity-runner', angle: 'a one-more-go endless flight: weave a ship through canyons/gates/gravity wells and hazards at increasing speed, near-miss bonuses, shield pickups. Think a slick neon tunnel-runner with parallax depth.' },
]

const concepts = (await parallel(CONCEPT_ANGLES.map(c => () =>
  agent(
    `You are a senior game designer. Propose ONE tight, FUN, achievable browser game concept for a single-file HTML5 Canvas spaceship game.
Lean into this angle: ${c.angle}
It must be implementable as a self-contained vanilla-JS canvas game and be visually spectacular. Be concrete about the core loop, controls, and what makes it feel great (the "juice").`,
    { schema: CONCEPT_SCHEMA, label: 'concept:' + c.key, phase: 'Design' }
  )
))).filter(Boolean)

log(`Got ${concepts.length} concepts. Synthesizing the strongest single design spec…`)

const spec = await agent(
  `You are the lead designer. Here are ${concepts.length} candidate spaceship-game concepts (JSON):

${JSON.stringify(concepts, null, 2)}

Synthesize ONE definitive, cohesive design spec for a single-file HTML5 Canvas spaceship game that will be both FUN and visually SPECTACULAR. Pick the strongest core loop as the backbone and graft the best ideas from the others — but keep it focused and achievable in one file (do not bloat it with every idea). Be concrete and prescriptive so three different engineers building from this spec would produce recognizably the same game. Specify controls precisely, the moment-to-moment loop, enemy/obstacle types, power-ups, difficulty ramp, scoring, win/lose, the visual direction and a concrete "juice" checklist, audio direction, and HUD.`,
  { schema: SPEC_SCHEMA, label: 'synthesize-spec', phase: 'Design' }
)

log(`Design locked: "${spec.title}" — ${spec.genre}. Building 3 independent implementations…`)

// ---------- Build ----------
phase('Build')
const SPEC_JSON = JSON.stringify(spec, null, 2)

const BUILDERS = [
  { i: 0, key: 'spectacle', emphasis: 'Maximize VISUAL SPECTACLE: rich additive/glowing particle systems, multi-layer parallax starfield + drifting nebula, engine/bullet trails, explosion debris, shockwaves, screen shake, score popups, vignette/bloom-ish layering, palette cohesion and polish. Still fully playable and complete.' },
  { i: 1, key: 'gamefeel', emphasis: 'Maximize GAME FEEL & DEPTH: tight responsive controls, satisfying weapons/hit-feedback, varied enemies/obstacles with distinct behaviors, a readable difficulty curve, meaningful power-ups, and a strong score loop. Visuals must still be vivid.' },
  { i: 2, key: 'robust', emphasis: 'Maximize ROBUSTNESS & BALANCE: clean, readable, definitely-runs code with no undefined refs, plus strong visuals AND fun gameplay. This candidate should be the safest bet to run flawlessly on first open.' },
]

const builds = await parallel(BUILDERS.map(b => () =>
  agent(
    `You are an expert HTML5 Canvas game developer. Build the COMPLETE game described by this design spec, as a single self-contained HTML file.

DESIGN SPEC (JSON):
${SPEC_JSON}

YOUR EMPHASIS FOR THIS BUILD: ${b.emphasis}

${HARD_REQS}

${SELF_CHECK}

Write the complete file to EXACTLY this absolute path using the Write tool: ${CANDS[b.i]}
Aim for a polished, complete implementation (roughly 600–1400 lines is fine). Do not stop until the file is fully written and self-consistent. Then return the path, whether you wrote it, an approximate line count, a short summary, and your most notable features.`,
    { schema: BUILD_SCHEMA, label: 'build:' + b.key, phase: 'Build' }
  ).then(r => ({ ...r, forcedPath: CANDS[b.i], key: b.key }))
)).then(rs => rs.filter(Boolean))

log(`Builds done: ${builds.map(b => b.key + (b.wrote ? '✓' : '✗')).join(', ')}. Judging candidates…`)

// ---------- Judge ----------
phase('Judge')
const JUDGE_LENSES = [
  { key: 'correctness', lens: 'CORRECTNESS / will-it-run. Read the code carefully and look for undefined variables/functions, syntax errors, broken game loop, references-before-definition, and crashes. A candidate that likely throws on load must score low regardless of how pretty it reads.' },
  { key: 'spectacle', lens: 'VISUAL SPECTACLE. How impressive, polished, and "wow" does this look in motion? Particles, parallax, glow, juice, cohesion. Reward genuine visual richness, penalize flat/static rendering.' },
  { key: 'gameplay', lens: 'GAMEPLAY & FUN. Is the core loop tight, clear, escalating, and satisfying? Controls, feedback, difficulty curve, replay pull.' },
]
const candList = CANDS.map((p, i) => `${i + 1}. ${p}`).join('\n')

const judges = (await parallel(JUDGE_LENSES.map(l => () =>
  agent(
    `You are a strict game judge evaluating through ONE lens: ${l.lens}

Read EACH of these candidate HTML game files (use the Read tool on each full file) and evaluate them against the design spec:
${candList}

DESIGN SPEC (JSON):
${SPEC_JSON}

Score each candidate 0–10 through your lens (be discriminating — do not give everything an 8). Use the EXACT file paths above as the "path" value. Set runsLikely=false for any candidate you believe would throw an error or render nothing on load. Return a ranking, the single best candidate's exact path as winnerPath, and any standout features from non-winners worth grafting into the final game.`,
    { schema: JUDGE_SCHEMA, label: 'judge:' + l.key, phase: 'Judge' }
  )
))).filter(Boolean)

// Aggregate scores across judges
const totals = {}
const runFlags = {}
for (const c of CANDS) { totals[c] = 0; runFlags[c] = 0 }
for (const j of judges) {
  for (const r of (j.ranking || [])) {
    if (totals[r.path] != null) {
      totals[r.path] += (typeof r.score === 'number' ? r.score : 0)
      if (r.runsLikely === false) runFlags[r.path] += 1
    }
  }
}
// Prefer candidates no judge flagged as broken; tie-break by total score
let winnerPath = CANDS[0]
let bestKey = -Infinity
for (const c of CANDS) {
  // heavy penalty for each "won't run" flag
  const key = totals[c] - runFlags[c] * 100
  if (key > bestKey) { bestKey = key; winnerPath = c }
}
const graft = []
for (const j of judges) for (const f of (j.bestFeaturesToGraft || [])) graft.push(f)
const graftUnique = Array.from(new Set(graft)).slice(0, 12)

log(`Winner: ${winnerPath} (scores: ${CANDS.map(c => c.split('/').pop() + '=' + totals[c] + (runFlags[c] ? '!' : '')).join(', ')}). Polishing…`)

// ---------- Polish: review -> fix -> verify loop ----------
phase('Polish')

const review = await agent(
  `You are a meticulous QA + game-polish reviewer. Read this complete HTML game file with the Read tool: ${winnerPath}

Find (1) actual BUGS / things that would break or misbehave at runtime (undefined refs, NaN, broken resize, listeners firing before init, game-over not reachable, restart not working, localStorage without guards, etc.), and (2) POLISH opportunities to make it more spectacular and more fun without adding fragility.

Be specific and actionable. List concrete items.`,
  { schema: REVIEW_SCHEMA, label: 'review:winner', phase: 'Polish' }
)

const graftText = graftUnique.length ? `\nAlso consider grafting these standout ideas from other candidates where they fit cleanly:\n- ${graftUnique.join('\n- ')}` : ''

let fix = await agent(
  `You are a senior game developer producing the FINAL, shippable version.

Read the winning candidate with the Read tool: ${winnerPath}

Apply ALL of these fixes and polish items:
BUGS:
- ${(review.bugs && review.bugs.length ? review.bugs : ['(none reported — still re-scan for issues)']).join('\n- ')}
POLISH:
- ${(review.polish && review.polish.length ? review.polish : ['(tighten visuals/feel where cheap)']).join('\n- ')}${graftText}

${HARD_REQS}

${SELF_CHECK}

Write the COMPLETE corrected, polished single-file game to EXACTLY this absolute path using the Write tool: ${FINAL}
Write the ENTIRE file (no diffs, no elisions, no "unchanged" placeholders). It must remain fully self-contained and runnable offline by double-clicking. Then return the path, whether you wrote it, and a concise changelog of what you changed.`,
  { schema: FIX_SCHEMA, label: 'fix:1', phase: 'Polish' }
)

let verify = await agent(
  `You are a release gatekeeper. Read the final game file with the Read tool: ${FINAL}
Statically verify it will actually run when opened in a browser via file://: check for undefined identifiers, syntax errors, an actually-driven requestAnimationFrame loop, reachable game-over and working restart, resize handling, and no external/network dependencies. Judge overall polish 0–10. List any CRITICAL issues (would prevent a clean, playable run) and minor issues.`,
  { schema: VERIFY_SCHEMA, label: 'verify:1', phase: 'Polish' }
)

let iter = 1
while ((verify.runsClean === false || (verify.criticalIssues && verify.criticalIssues.length > 0)) && iter < 3) {
  iter++
  log(`Verify found issues; fix pass ${iter}…`)
  fix = await agent(
    `You are fixing the final game file IN PLACE. Read it with the Read tool: ${FINAL}
Resolve every one of these issues found by the release gatekeeper:
CRITICAL:
- ${(verify.criticalIssues && verify.criticalIssues.length ? verify.criticalIssues : ['(none)']).join('\n- ')}
MINOR:
- ${(verify.minorIssues && verify.minorIssues.length ? verify.minorIssues : ['(none)']).join('\n- ')}

${SELF_CHECK}
Write the COMPLETE corrected file back to EXACTLY: ${FINAL} (entire file, no elisions). It must stay self-contained and runnable offline. Return the path, whether you wrote it, and a changelog.`,
    { schema: FIX_SCHEMA, label: 'fix:' + iter, phase: 'Polish' }
  )
  verify = await agent(
    `Read the final game file with the Read tool: ${FINAL} and statically verify it runs cleanly offline (undefined identifiers, syntax errors, driven rAF loop, reachable game-over + working restart, resize, no network deps). Score polish 0–10 and list critical/minor issues.`,
    { schema: VERIFY_SCHEMA, label: 'verify:' + iter, phase: 'Polish' }
  )
}

return {
  finalPath: FINAL,
  title: spec.title,
  tagline: spec.tagline || '',
  genre: spec.genre,
  controls: spec.controls,
  winnerCandidate: winnerPath,
  candidateScores: CANDS.map(c => ({ file: c.split('/').pop(), total: totals[c], wontRunFlags: runFlags[c] })),
  changelog: fix.changelog,
  verify,
  fixPasses: iter,
}
