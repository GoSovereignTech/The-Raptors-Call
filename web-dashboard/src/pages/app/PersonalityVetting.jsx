 import React, { useMemo, useState } from 'react';
import {
  ShieldCheck,
  Award,
  MessageSquare,
  CheckCircle2,
  ClipboardList,
  Users,
  Radio,
  ArrowRight,
  RotateCcw,
  Lock,
} from 'lucide-react';

// Aligned with millenniumRoutes.js & LikertTestLoader.jsx test keys.
// Update titles, credit values, and estimated times as you finalize all 20 modules.
export const VETTING_ASSESSMENTS = [
  { id: 'big5', route: '/Millennium/big5', title: 'Big Five Personality (OCEAN)', category: 'Core Trait', credits: 60, est: '7 min', reverseScored: true },
  { id: 'emoReg', route: '/Millennium/test/emoReg', title: 'Emotional Regulation Scale', category: 'Mood & Regulation', credits: 60, est: '5 min', reverseScored: true },
  { id: 'passAgg', route: '/Millennium/test/passAgg', title: 'Passive-Aggressive Tendency Scale', category: 'Behavioral Safety', credits: 65, est: '5 min', reverseScored: true },
  { id: 'empathy', route: '/Millennium/test/empathy', title: 'Empathy Levels Assessment', category: 'Community Trust', credits: 55, est: '5 min', reverseScored: true },
  { id: 'conflict', route: '/Millennium/conflict', title: 'Dutch Conflict Management Styles', category: 'Interpersonal', credits: 60, est: '6 min', reverseScored: false },
  { id: 'll', route: '/Millennium/ll', title: 'Love Languages Profile', category: 'Relationship', credits: 45, est: '5 min', reverseScored: false },
  { id: 'DoWeAgree', route: '/Millennium/DoWeAgree', title: 'Core Alignment ("Do We Agree")', category: 'Relationship & Family', credits: 55, est: '6 min', reverseScored: false },
  { id: 'relPersist', route: '/Millennium/test/relPersist', title: 'Relationship Persistence Scale', category: 'Relationship', credits: 50, est: '5 min', reverseScored: true },
  { id: 'pOpt', route: '/Millennium/test/pOpt', title: 'Pessimism vs. Optimism Scale', category: 'Mood State', credits: 45, est: '4 min', reverseScored: true },
  { id: 'comm', route: '/Millennium/comm', title: 'Communication Style Inventory', category: 'Interpersonal', credits: 50, est: '5 min', reverseScored: false },
  { id: 'mdq', route: '/Millennium/mdq', title: 'Mood Spectrum Screen (MDQ)', category: 'Mood State', credits: 50, est: '4 min', reverseScored: false },
  { id: 'hcl', route: '/Millennium/hcl', title: 'Energy & Activation Check (HCL)', category: 'Mood State', credits: 45, est: '4 min', reverseScored: false },
  { id: 'mnp', route: '/Millennium/mnp', title: 'MNP Behavioral Profile', category: 'Core Trait', credits: 50, est: '5 min', reverseScored: false },
  { id: 'att', route: '/Millennium/att', title: 'Attachment Style Assessment', category: 'Relationship', credits: 55, est: '6 min', reverseScored: false },
  // Modules 15–20 placeholders to reach your 20-test battery
  //{ id: 'stressResilience', route: '/Millennium/test/stressResilience', title: 'Acute Stress & Composure Check', category: 'Behavioral Safety', credits: 60, est: '5 min', reverseScored: true },
  //{ id: 'boundaryRespect', route: '/Millennium/test/boundaryRespect', title: 'Boundaries & Consent Alignment', category: 'Safety & Family', credits: 65, est: '6 min', reverseScored: true },
  //{ id: 'accountability', route: '/Millennium/test/accountability', title: 'Accountability & Repair Orientation', category: 'Community Trust', credits: 55, est: '5 min', reverseScored: true },
  //{ id: 'impulseCheck', route: '/Millennium/test/impulseCheck', title: 'Impulse & Follow-Through Check', category: 'Behavioral Safety', credits: 60, est: '5 min', reverseScored: true },
  //{ id: 'familyRoles', route: '/Millennium/test/familyRoles', title: 'Family & Household Expectations', category: 'Relationship & Family', credits: 45, est: '5 min', reverseScored: false },
  //{ id: 'meshReadiness', route: '/Millennium/test/meshReadiness', title: 'Team Coordination & Protocol Readiness', category: 'Community Trust', credits: 50, est: '5 min', reverseScored: false },
];

// Candidate-facing open baseline questions.
// Note: Collateral contact questions (q1–q4) and reviewer/background fields
// stay inside AdminVettingForm.jsx for admin/reviewer use only.
const OPEN_BASELINE_QUESTIONS = [
  {
    id: 'disagreement',
    label: 'Disagreements & High-Stakes Friction',
    prompt: 'Describe a time you disagreed strongly with someone or felt disrespected. How did you respond in the moment, and how did you handle follow-up?',
    placeholder: 'Focus on concrete actions, communication, and resolution...',
  },
  {
    id: 'boundaries',
    label: 'Boundaries & Hearing "No"',
    prompt: 'Describe a time someone told you "no" or set a firm boundary with you, and what non-negotiable standards you hold in family or team settings.',
    placeholder: 'Share how you accept boundaries and communicate your own...',
  },
  {
    id: 'pressureRole',
    label: 'Behavior Under Pressure',
    prompt: 'In a stressful or time-sensitive situation, how do you typically react—do you steady others, follow structured steps, or step back to assess?',
    placeholder: 'Give a brief, realistic example...',
  },
];

const BASELINE_CREDITS = 150;

export default function PersonalityVetting({
  candidateId = null,
  onLaunchTest,
  onSaveVettingProgress,
  onExit,
}) {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'baseline' | 'battery'
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [answers, setAnswers] = useState({
    disagreement: '',
    boundaries: '',
    pressureRole: '',
  });
  const [baselineSubmitted, setBaselineSubmitted] = useState(false);

  // Store completed test results keyed by test id: { completedAt, score, maxScore }
  const [completedMap, setCompletedMap] = useState({
    big5: { completedAt: new Date().toISOString(), score: 78, maxScore: 100 },
  });

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(VETTING_ASSESSMENTS.map((t) => t.category)))],
    []
  );

  const visibleTests = useMemo(
    () =>
      categoryFilter === 'All'
        ? VETTING_ASSESSMENTS
        : VETTING_ASSESSMENTS.filter((t) => t.category === categoryFilter),
    [categoryFilter]
  );

  const completedCount = Object.keys(completedMap).length;
  const testCredits = VETTING_ASSESSMENTS.reduce(
    (sum, t) => (completedMap[t.id] ? sum + t.credits : sum),
    0
  );
  const earnedBaselineCredits = baselineSubmitted ? BASELINE_CREDITS : 0;
  const totalCredits = testCredits + earnedBaselineCredits;
  const maxCredits =
    VETTING_ASSESSMENTS.reduce((sum, t) => sum + t.credits, 0) + BASELINE_CREDITS;

  // Maps toward your pending_review -> tier1 (probation) -> tier2 (cleared) flow
  const clearance = useMemo(() => {
    if (totalCredits >= 750 && completedCount >= 10) {
      return {
        tierLabel: 'Tier 2 Ready (Full Cleared Eligibility)',
        statusBadge: 'tier2',
        badgeClass: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
        barClass: 'bg-emerald-400',
      };
    }
    if (totalCredits >= 250 || completedCount >= 3) {
      return {
        tierLabel: 'Tier 1 Eligible (Probation & Guided Matching)',
        statusBadge: 'tier1',
        badgeClass: 'text-sky-400 border-sky-500/30 bg-sky-500/10',
        barClass: 'bg-sky-400',
      };
    }
    return {
      tierLabel: 'Pending Review (Initial Baseline)',
      statusBadge: 'pending_review',
      badgeClass: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
      barClass: 'bg-amber-400',
    };
  }, [totalCredits, completedCount]);

  function syncProgress(nextBaselineSubmitted, nextAnswers, nextCompletedMap) {
    if (!onSaveVettingProgress) return;
    const nextTestCredits = VETTING_ASSESSMENTS.reduce(
      (sum, t) => (nextCompletedMap[t.id] ? sum + t.credits : sum),
      0
    );
    const nextTotal =
      nextTestCredits + (nextBaselineSubmitted ? BASELINE_CREDITS : 0);

    onSaveVettingProgress({
      candidateId,
      baselineSubmitted: nextBaselineSubmitted,
      openBaselineAnswers: nextAnswers,
      completedAssessments: nextCompletedMap,
      vettingCredits: nextTotal,
      completedTestCount: Object.keys(nextCompletedMap).length,
      totalTestCount: VETTING_ASSESSMENTS.length,
    });
  }

  function handleBaselineSubmit(e) {
    e.preventDefault();
    const allFilled = Object.values(answers).every((v) => v.trim().length > 0);
    if (!allFilled) return;
    setBaselineSubmitted(true);
    syncProgress(true, answers, completedMap);
    setActiveTab('battery');
  }

  function handleAssessmentAction(test) {
    // If parent router/loader handles actual LikertTest execution, delegate to it
    if (onLaunchTest) {
      onLaunchTest(test);
      return;
    }

    // Fallback toggle for standalone preview/testing
    setCompletedMap((prev) => {
      const next = { ...prev };
      if (next[test.id]) {
        delete next[test.id];
      } else {
        next[test.id] = {
          completedAt: new Date().toISOString(),
          score: Math.round(test.maxScore * 0.75) || 75,
          maxScore: 100,
        };
      }
      syncProgress(baselineSubmitted, answers, next);
      return next;
    });
  }

  const allBaselineFilled = Object.values(answers).every((v) => v.trim().length > 0);
  const progressPct = Math.min(100, Math.round((totalCredits / maxCredits) * 100));

  return (
    <div className="min-h-screen bg-raptor-void px-4 py-6 text-slate-100 sm:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-raptor-cyan/30 bg-raptor-cyan/10 text-raptor-cyan">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-raptor-cyan">
                Shared Vetting &amp; Compatibility Hub
              </span>
              <h1 className="text-lg font-semibold text-slate-100">
                Personality, Mood &amp; Readiness Vetting
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-1.5 text-xs">
              <Award className="h-4 w-4 text-amber-400" />
              <span className="text-slate-400">Credits:</span>
              <span className="font-mono font-semibold text-amber-400">
                {totalCredits} / {maxCredits}
              </span>
            </div>
            {onExit && (
              <button
                type="button"
                onClick={onExit}
                className="rounded-lg border border-slate-800 bg-slate-900/40 px-3 py-1.5 text-xs text-slate-300 hover:border-slate-700 hover:text-white"
              >
                Back
              </button>
            )}
          </div>
        </header>

        {/* Shared Ecosystem & Clearance Summary */}
        <section className="grid gap-4 rounded-xl border border-slate-800 bg-slate-900/40 p-5 md:grid-cols-3">
          <div className="space-y-2 md:col-span-2">
            <p className="text-sm leading-relaxed text-slate-300">
              Complete your baseline once to support both{' '}
              <span className="font-medium text-slate-100">
                The Millennium Relationship &amp; Family System
              </span>{' '}
              and{' '}
              <span className="font-medium text-slate-100">
                The Raptors Call
              </span>
              . Start with three open-ended prompts for broad context, then complete
              individual personality and mood modules at your own pace to earn credits.
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-raptor-cyan" />
                Millennium Family &amp; Relationship Matching
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Radio className="h-3.5 w-3.5 text-emerald-400" />
                Raptors Call Community &amp; Team Readiness
              </span>
            </div>
            <div className="flex items-center gap-1.5 pt-1 text-[11px] text-slate-500">
              <Lock className="h-3 w-3 shrink-0 text-slate-500" />
              Collateral reference checks, background verifications, and reviewer notes remain private in the admin vetting workflow.
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-slate-800 bg-slate-950/70 p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Vetting Standing</span>
                <span className="font-mono">
                  {completedCount}/{VETTING_ASSESSMENTS.length} tests
                </span>
              </div>
              <span
                className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${clearance.badgeClass}`}
              >
                {clearance.tierLabel}
              </span>
            </div>

            <div className="mt-4 space-y-1.5">
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full transition-all duration-300 ${clearance.barClass}`}
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-slate-500">
                <span>{progressPct}% of credit pool</span>
                <span>Baseline: {baselineSubmitted ? 'Done' : 'Open'}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Tabs */}
        <nav className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
          {[
            { id: 'overview', label: '1. How It Works' },
            {
              id: 'baseline',
              label: `2. Open Baseline (${baselineSubmitted ? 'Completed' : `+${BASELINE_CREDITS} cr`})`,
            },
            {
              id: 'battery',
              label: `3. Assessment Battery (${completedCount}/${VETTING_ASSESSMENTS.length})`,
            },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-raptor-cyan/15 text-raptor-cyan border border-raptor-cyan/40'
                    : 'border border-slate-800 bg-slate-900/40 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="grid gap-5 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/40 p-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-raptor-cyan">
                    Phase 01 · Open Questions
                  </span>
                  <span className="font-mono text-xs text-amber-400">
                    +{BASELINE_CREDITS} Credits
                  </span>
                </div>
                <h2 className="flex items-center gap-2 text-base font-semibold text-slate-100">
                  <MessageSquare className="h-4 w-4 text-raptor-cyan" />
                  Broad Situational Baseline
                </h2>
                <p className="text-sm leading-relaxed text-slate-400">
                  Answer three open-ended prompts covering conflict, boundaries, and
                  pressure responses first so you do not face a wall of 20 questionnaires
                  on day one.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab('baseline')}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-raptor-cyan to-raptor-blue px-4 py-2.5 text-sm font-semibold text-raptor-void transition hover:brightness-110"
              >
                {baselineSubmitted ? 'Edit Baseline Answers' : 'Start Open Baseline'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/40 p-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                    Phase 02 · Credit-Incentivized Modules
                  </span>
                  <span className="font-mono text-xs text-amber-400">
                    Up to +{maxCredits - BASELINE_CREDITS} Credits
                  </span>
                </div>
                <h2 className="flex items-center gap-2 text-base font-semibold text-slate-100">
                  <ClipboardList className="h-4 w-4 text-emerald-400" />
                  20 Personality &amp; Mood Assessments
                </h2>
                <p className="text-sm leading-relaxed text-slate-400">
                  Take individual personality, mood, and behavioral Likert modules one at
                  a time. Each completed assessment awards credits toward higher vetting
                  standing and team/relationship matching.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab('battery')}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:bg-slate-800"
              >
                Open 20-Test Battery
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: OPEN BASELINE */}
        {activeTab === 'baseline' && (
          <form
            onSubmit={handleBaselineSubmit}
            className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/40 p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h2 className="text-base font-semibold text-slate-100">
                  Open-Ended Baseline Questions
                </h2>
                <p className="text-xs text-slate-400">
                  Covers broad behavioral patterns quickly and awards {BASELINE_CREDITS} vetting credits.
                </p>
              </div>
              {baselineSubmitted && (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Baseline Recorded
                </span>
              )}
            </div>

            {OPEN_BASELINE_QUESTIONS.map((q, index) => (
              <div key={q.id} className="space-y-1.5">
                <label
                  htmlFor={q.id}
                  className="block text-sm font-medium text-slate-200"
                >
                  {index + 1}. {q.label}
                </label>
                <p className="text-xs text-slate-400">{q.prompt}</p>
                <textarea
                  id={q.id}
                  rows={3}
                  required
                  value={answers[q.id]}
                  onChange={(e) =>
                    setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                  }
                  placeholder={q.placeholder}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-raptor-cyan"
                />
              </div>
            ))}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="submit"
                disabled={!allBaselineFilled}
                className="rounded-lg bg-gradient-to-r from-raptor-cyan to-raptor-blue px-4 py-2.5 text-sm font-semibold text-raptor-void transition hover:brightness-110 disabled:cursor-not-allowed disabled:bg-slate-800 disabled:bg-none disabled:text-slate-500"
              >
                {baselineSubmitted
                  ? 'Update Baseline'
                  : `Submit Baseline (+${BASELINE_CREDITS} Credits)`}
              </button>
            </div>
          </form>
        )}

        {/* TAB 3: 20-TEST BATTERY */}
        {activeTab === 'battery' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                      categoryFilter === cat
                        ? 'border-raptor-cyan bg-raptor-cyan/15 text-raptor-cyan'
                        : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <span className="text-xs text-slate-400">
                Showing {visibleTests.length} of {VETTING_ASSESSMENTS.length} modules
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {visibleTests.map((test, idx) => {
                const done = Boolean(completedMap[test.id]);
                return (
                  <div
                    key={test.id}
                    className={`flex flex-col justify-between rounded-xl border p-4 transition-colors ${
                      done
                        ? 'border-emerald-500/35 bg-emerald-950/15'
                        : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono text-slate-500">
                          #{String(idx + 1).padStart(2, '0')} · {test.est}
                        </span>
                        <span className="font-mono font-medium text-amber-400">
                          +{test.credits} cr
                        </span>
                      </div>

                      <h3 className="text-sm font-semibold text-slate-100">
                        {test.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400">
                        <span className="rounded bg-slate-800/90 px-2 py-0.5">
                          {test.category}
                        </span>
                        {test.reverseScored && (
                          <span className="rounded bg-slate-800/60 px-2 py-0.5 text-slate-500">
                            Rev-scored items
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAssessmentAction(test)}
                      className={`mt-4 flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                        done
                          ? 'border border-emerald-500/30 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/20'
                          : 'border border-slate-700 bg-slate-800/80 text-slate-100 hover:bg-slate-800'
                      }`}
                    >
                      {done ? (
                        <>
                          {onLaunchTest ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5" /> Completed · Retake
                            </>
                          ) : (
                            <>
                              <RotateCcw className="h-3.5 w-3.5" /> Completed (Reset Preview)
                            </>
                          )}
                        </>
                      ) : (
                        <>
                          Start Assessment <ArrowRight className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}