// components/TestNavigation.jsx

/*
Expecting 
  const tests = [
    {
      categoryId: "personalityTests",
      category:"Personality Tests",
      tests:[ 
        {isCompleted:false, questionLen:15, estTime:"", scoringType : "unique", nme: "Big 5 Personality Test", path: "big5"},
        {isCompleted:false, questionLen:85, estTime:"", scoringType : "unique", nme: "Communication Style", path: "comm"},
        {isCompleted:false, questionLen:15, estTime:"", scoringType : "unique", nme: "Love Languages", path: "ll"},
        {isCompleted:false, questionLen:35, estTime:"", scoringType : "unique", nme: "Moods 1", path: "mdq"},
        {isCompleted:false, questionLen:15, estTime:"", scoringType : "unique", nme: "hcl32", path: "hcl"},
        {isCompleted:false, questionLen:15, estTime:"", scoringType : "unique", nme: "MNP", path: "mnp"},
        {isCompleted:false, questionLen:35, estTime:"", scoringType : "unique", nme: "Attachment Style", path: "att"},
        {isCompleted:false, questionLen:25, estTime:"", scoringType : "unique", nme: "Dutch Conflict Management Styles", path: "conflict"},
        {isCompleted:false, questionLen:15, estTime:"", scoringType : "likert", nme: "Passive Aggressive Scale", path: "passAgg"},
        {isCompleted:false, questionLen:15, estTime:"", scoringType : "likert", nme: "Emotional Regulatio", path: "emoReg"},
        {isCompleted:false, questionLen:15, estTime:"", scoringType : "likert", nme: "Empathy", path: "empathy"},
        {isCompleted:false, questionLen:15, estTime:"", scoringType : "likert", nme: "Relationship Persistence", path: "relPersist"},
        {isCompleted:false, questionLen:15, estTime:"", scoringType : "likert", nme: "Pessimism-Optimism scale", path: "/auth/pOpt"} //  old auth/pessmOpt 
      ]
    },
    {
      categoryId:"challenges",
      category:"Personality Challengs",
      tests :[]
    },
     
  ];
*/
// components/PersonalityCard/TestNavigation.jsx
import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

const REFERENCE_CARDS = {
  bwbm: [
    '/auth/samplePersonalityCards/tarot-cards-sample--26----1.png',
    '/auth/samplePersonalityCards/tarot-cards-sample--31---.png',
    '/auth/samplePersonalityCards/tarot-cards-sample--41---.png',
    '/auth/samplePersonalityCards/tarot-cards-sample--38---.png',
  ],
  bmbw: [
    '/auth/samplePersonalityCards/bm-bw--.png',
    '/auth/samplePersonalityCards/bm-bw--green.png',
  ],
  bmww: ['/auth/samplePersonalityCards/bm-ww----.png'],
  bwwm: ['/auth/samplePersonalityCards/bwwm-.png'],
  wwsingle: ['/auth/samplePersonalityCards/wwsingle-3x-.png'],
  bwsingle: [
    '/auth/samplePersonalityCards/bwsingle-1.png',
    '/auth/samplePersonalityCards/bwsingle-2.png',
    '/auth/samplePersonalityCards/bwsingle-3.png',
    '/auth/samplePersonalityCards/bw-single--.png',
    '/auth/samplePersonalityCards/bw-single-gogExperience_avatar_art_deco_card_g.png',
    '/auth/samplePersonalityCards/bwsingle--EA7.jpeg',
  ],
  wwbmpoly: ['/auth/samplePersonalityCards/wwbmpoly.png'],
  bwwwpoly: ['/auth/samplePersonalityCards/bw-poly.png'],
  bmwwpoly: ['/auth/samplePersonalityCards/bmwwpoly.png'],
  wwww: [
    '/auth/samplePersonalityCards/wwww--x3.png',
    '/auth/samplePersonalityCards/ww-ww--lez--.png',
    '/auth/samplePersonalityCards/ww-ww--les.png',
    '/auth/samplePersonalityCards/ww-ww-les.png',
    '/auth/samplePersonalityCards/ww-ww---lez--.png',
    '/auth/samplePersonalityCards/ww-ww--.png',
  ],
  wwwm: [
    '/auth/samplePersonalityCards/ww-wm----d.png',
    '/auth/samplePersonalityCards/ww-wm--.png',
    '/auth/samplePersonalityCards/ww-wm--hips.png',
    '/auth/samplePersonalityCards/ww-wm----.png',
  ],
  default: ['/auth/samplePersonalityCards/ww-wm----d.png'],
};

const TEST_CATEGORIES = [
  {
    categoryId: 'profileAndPreference',
    category: 'Profile & Preference',
    tests: [
      {
        credits: 15,
        isCompleted: false,
        questionLen: 15,
        estTime: '',
        scoringType: 'unique',
        nme: 'Profile & Preferences',
        path: 'profile',
      },
    ],
  },
  {
    categoryId: 'personalityTests',
    category: 'Personality Tests',
    tests: [
      { credits: 15, isCompleted: false, questionLen: 15, estTime: '', scoringType: 'unique', nme: 'Big 5 Personality Test', path: 'big5' },
      { credits: 15, isCompleted: false, questionLen: 85, estTime: '', scoringType: 'unique', nme: 'Communication Style', path: 'comm' },
      { credits: 15, isCompleted: false, questionLen: 15, estTime: '', scoringType: 'unique', nme: 'Love Languages', path: 'll' },
      { credits: 15, isCompleted: false, questionLen: 35, estTime: '', scoringType: 'unique', nme: 'Moods 1', path: 'mdq' },
      { credits: 15, isCompleted: false, questionLen: 15, estTime: '', scoringType: 'unique', nme: 'HCL-32', path: 'hcl' },
      { credits: 15, isCompleted: false, questionLen: 15, estTime: '', scoringType: 'unique', nme: 'MNP', path: 'mnp' },
      { credits: 15, isCompleted: false, questionLen: 35, estTime: '', scoringType: 'unique', nme: 'Attachment Style', path: 'att' },
      { credits: 15, isCompleted: false, questionLen: 25, estTime: '', scoringType: 'unique', nme: 'Dutch Conflict Management Styles', path: 'conflict' },
      { credits: 15, isCompleted: false, questionLen: 15, estTime: '', scoringType: 'likert', nme: 'Passive Aggressive Scale', path: 'passAgg' },
      { credits: 15, isCompleted: false, questionLen: 15, estTime: '', scoringType: 'likert', nme: 'Emotional Regulation', path: 'emoReg' },
      { credits: 15, isCompleted: false, questionLen: 15, estTime: '', scoringType: 'likert', nme: 'Empathy', path: 'empathy' },
      { credits: 15, isCompleted: false, questionLen: 15, estTime: '', scoringType: 'likert', nme: 'Relationship Persistence', path: 'relPersist' },
      { credits: 15, isCompleted: false, questionLen: 15, estTime: '', scoringType: 'likert', nme: 'Pessimism-Optimism Scale', path: 'pOpt' },
    ],
  },
  {
    categoryId: 'personalityCard',
    category: 'Personality Card',
    tests: [],
    cardDescription: 'Sympathetic, Humanitarian, Lover',
  },
  {
    categoryId: 'challenges',
    category: 'Personality Challenges',
    tests: [
      { credits: 15, isCompleted: false, questionLen: 5, estTime: '', scoringType: 'unique', nme: 'General - How to be a Friend', path: 'challengeHowToBeAFriend' },
      { credits: 15, isCompleted: false, questionLen: 5, estTime: '', scoringType: 'unique', nme: 'General - Top 3 Most Important Relationship Skills', path: 'challengeTop3' },
      { credits: 15, isCompleted: false, questionLen: 5, estTime: '', scoringType: 'unique', nme: 'General - Patterns of Compatibility', path: 'challengeCompatibility' },
      { credits: 15, isCompleted: false, questionLen: 5, estTime: '', scoringType: 'unique', nme: 'General - Calculate the Real Value of Your Partner', path: 'theRealValue' },
      { credits: 15, isCompleted: false, questionLen: 5, estTime: '', scoringType: 'unique', nme: 'General - Understanding Relationship Accents', path: 'challengeAccents' },
      { credits: 15, isCompleted: false, questionLen: 5, estTime: '', scoringType: 'unique', nme: 'General - How This Prevents 100s of Relationship Problems Before They Start', path: 'challengePrevent100' },
      { credits: 15, isCompleted: false, questionLen: 5, estTime: '', scoringType: 'unique', nme: 'General - Emotional Regulation 101', path: 'challengeEmotionalReg' },
      { credits: 15, isCompleted: false, questionLen: 5, estTime: '', scoringType: 'unique', nme: 'General - Attachment Styles 101', path: 'challengeAttachmentStyles' },
      { credits: 15, isCompleted: false, questionLen: 5, estTime: '', scoringType: 'unique', nme: 'UNIQUE Challenges JUST FOR YOU', path: 'challengesJustForYou' },
    ],
  },
];

function getRandomImage(genderPrefKey) {
  const images = REFERENCE_CARDS[genderPrefKey] || REFERENCE_CARDS.default;
  const idx = Math.floor(Math.random() * images.length);
  return images[idx];
}

function parseQueryParams() {
  const params = new URLSearchParams(window.location.search);

  let creditValue = 100;
  const creditParam = params.get('q');
  if (creditParam) {
    const parsedCredits = parseInt(creditParam, 10);
    if (!Number.isNaN(parsedCredits) && parsedCredits > 0 && parsedCredits <= 3000) {
      creditValue = parsedCredits;
    }
  }

  const validPartnershipKeys = Object.keys(REFERENCE_CARDS);
  let partnershipValue = 'wmww';
  const partnershipParam = params.get('p');
  if (partnershipParam && validPartnershipKeys.includes(partnershipParam)) {
    partnershipValue = partnershipParam;
  }

  return { credits: creditValue, partnership: partnershipValue };
}

function AccordionSection({ id, title, isOpen, onToggle, children }) {
  return (
    <div className="border-b border-slate-800 last:border-b-0">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`accordion-panel-${id}`}
        onClick={() => onToggle(id)}
        className="flex w-full items-center justify-between px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-200 hover:bg-slate-800/60"
      >
        <span>{title}</span>
        <span className="ml-2 text-slate-400">{isOpen ? '−' : '+'}</span>
      </button>

      {isOpen && (
        <div
          id={`accordion-panel-${id}`}
          className="space-y-1.5 bg-slate-950/50 px-3 py-2.5 text-xs text-slate-300"
        >
          {children}
        </div>
      )}
    </div>
  );
}

const TestNavigation = () => {
  const [cardPath, setCardPath] = useState('/auth/samplePersonalityCards/bmwwpoly.png');
  const [credits, setCredits] = useState(100);
  const [navOpen, setNavOpen] = useState(false);
  const [openSection, setOpenSection] = useState(TEST_CATEGORIES[0]?.categoryId || '');

  const toggleNav = () => setNavOpen((prev) => !prev);

  const toggleSection = (id) => {
    setOpenSection((prev) => (prev === id ? '' : id));
  };

  useEffect(() => {
    const parsed = parseQueryParams();
    try {
      window.localStorage.setItem('credits', String(parsed.credits));
      window.localStorage.setItem('partnership', parsed.partnership);
    } catch {
      // Ignore storage restrictions in private/restricted browsers
    }
    setCredits(parsed.credits);
    setCardPath(getRandomImage(parsed.partnership));
  }, []);

  return (
    <nav className={`test-nav rounded-xl border border-slate-800 bg-slate-900/90 text-slate-100 ${navOpen ? 'is-visible' : ''}`}>
      <div className="space-y-3 border-b border-slate-800 p-3">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={toggleNav}
            className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-semibold text-slate-100 hover:bg-slate-700"
          >
            MENU
          </button>
          <span className="font-mono text-xs text-amber-400">
            Credits: [{credits}]
          </span>
        </div>

        <ol className="list-decimal space-y-1 pl-4 text-[11px] text-slate-400">
          <li>
            <strong className="text-slate-200">Personality Tests</strong> — self-awareness &amp; compatibility matching
          </li>
          <li>
            <strong className="text-slate-200">Personality Card</strong> — visual trait summary
          </li>
          <li>
            <strong className="text-slate-200">Personality Challenges</strong> — practical skills &amp; habits
          </li>
        </ol>
      </div>

      <div className="divide-y divide-slate-800">
        {TEST_CATEGORIES.map((category) => {
          const sectionId = category.categoryId;
          return (
            <AccordionSection
              key={sectionId}
              id={sectionId}
              title={category.category}
              isOpen={openSection === sectionId}
              onToggle={toggleSection}
            >
              {category.categoryId === 'personalityCard' ? (
                <div className="space-y-2">
                  <div className="font-medium text-sky-300">Sample Personality Card</div>
                  <p className="text-[11px] text-slate-400">
                    Sample card preview. Completing assessments updates your trait constellation.
                  </p>
                  <img
                    src={cardPath}
                    alt="Sample personality card preview"
                    className="w-full rounded-lg border border-slate-800 object-cover"
                  />
                  {category.cardDescription && (
                    <p className="text-center text-xs text-slate-300">
                      {category.cardDescription}
                    </p>
                  )}
                </div>
              ) : (
                <div className="space-y-1">
                  {category.categoryId !== 'challenges' && (
                    <div className="text-right text-[11px] font-medium text-slate-400">
                      Questions
                    </div>
                  )}

                  {category.tests.map((test) => (
                    <NavLink
                      key={test.path}
                      to={test.path}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors ${
                          isActive
                            ? 'bg-sky-500/20 text-sky-300 font-medium'
                            : 'text-slate-300 hover:bg-slate-800/80'
                        }`
                      }
                    >
                      <span className="truncate pr-2">{test.nme}</span>
                      <span className="shrink-0 rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[11px] text-slate-400">
                        {test.isCompleted ? '✓' : test.questionLen}
                      </span>
                    </NavLink>
                  ))}
                </div>
              )}
            </AccordionSection>
          );
        })}

        <AccordionSection
          id="history"
          title="History"
          isOpen={openSection === 'history'}
          onToggle={toggleSection}
        >
          <NavLink
            to="comingSoon"
            className={({ isActive }) =>
              `block rounded-lg px-2.5 py-1.5 text-xs ${
                isActive ? 'bg-sky-500/20 text-sky-300' : 'text-slate-300 hover:bg-slate-800/80'
              }`
            }
          >
            Personal History (Open-Ended)
          </NavLink>
        </AccordionSection>

        <AccordionSection
          id="matched"
          title="Matched"
          isOpen={openSection === 'matched'}
          onToggle={toggleSection}
        >
          <NavLink
            to="comingSoon"
            className={({ isActive }) =>
              `block rounded-lg px-2.5 py-1.5 text-xs ${
                isActive ? 'bg-sky-500/20 text-sky-300' : 'text-slate-300 hover:bg-slate-800/80'
              }`
            }
          >
            Sign Up For The Match — Coming Soon
          </NavLink>
        </AccordionSection>

        <AccordionSection
          id="novel"
          title="Get the Novel"
          isOpen={openSection === 'novel'}
          onToggle={toggleSection}
        >
          <p className="text-[11px] text-slate-400">
            The novel illustrates all 7 phases of the Millennium Family System.
          </p>
          <a
            href="https://millenniumFamily2.carrd.co"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-lg bg-sky-500/15 px-2.5 py-1.5 text-xs font-medium text-sky-300 hover:bg-sky-500/25"
          >
            Get the Novel →
          </a>
          <img
            src="/auth/samplePersonalityCards/SMALLER-MD-COVER-Purple Sky Book Cover (15).png"
            alt="Book cover for the Millennium Family System novel"
            className="mt-2 w-full rounded-lg border border-slate-800 object-cover"
          />
        </AccordionSection>
      </div>
    </nav>
  );
};

export default TestNavigation;
 