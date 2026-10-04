export type TestDomain = 'military' | 'law-enforcement' | 'civilian' | 'mixed';
export type TestType =
  | 'general-fitness'
  | 'occupational'
  | 'entry'
  | 'selection'
  | 'qualification'
  | 'benchmark'
  | 'custom';
export type TestStatus = 'current' | 'legacy' | 'custom';

export type TestCollection =
  | 'general-fitness'
  | 'loaded-endurance'
  | 'tactical-occupational'
  | 'selection-entry'
  | 'strength-work-capacity'
  | 'running-aerobic'
  | 'agility-power'
  | 'water-swim'
  | 'custom-practice'
  | 'legacy';

export type TestCapability =
  | 'aerobic-endurance'
  | 'loaded-endurance'
  | 'loaded-carry'
  | 'speed'
  | 'agility'
  | 'coordination'
  | 'obstacle-movement'
  | 'work-capacity'
  | 'upper-body-push'
  | 'upper-body-pull'
  | 'relative-strength'
  | 'absolute-strength'
  | 'lower-body-strength'
  | 'trunk-endurance'
  | 'grip-strength'
  | 'explosive-power'
  | 'swimming'
  | 'water-confidence';

export type TestEquipmentTag =
  | 'measured-course'
  | 'stopwatch'
  | 'track'
  | 'ruck'
  | 'weighted-vest'
  | 'hand-loads'
  | 'gas-mask'
  | 'pull-up-bar'
  | 'medicine-ball-10kg'
  | 'pool'
  | 'grip-dynamometer'
  | 'cones'
  | 'bench-press'
  | 'barbell'
  | 'dip-bars'
  | 'rope'
  | 'audio-shuttle-test'
  | 'obstacle-course'
  | 'boots'
  | 'uniform'
  | 'weapon-or-equivalent'
  | 'free-weights';

export type TestEnvironment = 'indoor' | 'outdoor' | 'track' | 'gym' | 'pool' | 'mixed';

export type TestReproducibility =
  | 'fully-reproducible'
  | 'reproducible-with-equipment'
  | 'partial-only'
  | 'not-self-testable';

export type TestScoringMode =
  | 'pass-fail'
  | 'scored'
  | 'graded'
  | 'indicative'
  | 'custom'
  | 'mixed';

export type TestNativeUnits = 'metric' | 'imperial' | 'mixed';

export interface TestAdministration {
  selfTestable: boolean;
  reproducibility: TestReproducibility;
  environments: TestEnvironment[];
  officialSetupRequired?: boolean;
  officialResultRequiresAdministration?: boolean;
  supervision?: 'not-required' | 'recommended' | 'required';
  notes?: string[];
}

export interface TestFeaturedMetric {
  label: string;
  value: string;
  detail?: string;
}

export interface TestSource {
  label: string;
  url: string;
  authority: 'official' | 'secondary';
  verifiedOn?: string;
}

export interface TestEvent {
  name: string;
  description?: string;
  category?: string;
  official?: boolean;
}

export interface TestStandardGroup {
  name: string;
  kind:
    | 'official-pass-standard'
    | 'official-scoring-scale'
    | 'official-prerequisite'
    | 'indicative-benchmark'
    | 'practice-target'
    | 'legacy-standard'
    | 'custom-standard';
  description?: string;
  standards: string[];
}

export interface TestItem {
  id: string;
  slug: string;
  /**
   * Primary UI title. May include `\n` where an intentional card/overview line break is required.
   * Renderers that do not preserve whitespace can normalize it as needed.
   */
  title: string;
  /** Optional shorter label for constrained UI such as selectors/comparison controls. */
  displayTitle?: string;
  /** Optional controlled line structure for the large detail-page heading. */
  displayTitleLines?: string[];
  short: string;
  overview: string;

  country?: string;
  organization?: string;
  domain?: TestDomain;
  testType?: TestType[];
  status?: TestStatus;
  sourceStatus?: string;
  officialSources?: TestSource[];
  collections?: TestCollection[];
  capabilities?: TestCapability[];
  equipment?: TestEquipmentTag[];
  administration?: TestAdministration;
  featuredMetric?: TestFeaturedMetric;
  scoringMode?: TestScoringMode;
  nativeUnits?: TestNativeUnits;
  searchTerms?: string[];

  /**
   * Structured event metadata for filtering, comparison and future UI work.
   * `components` remains available for the existing display layer.
   */
  events?: TestEvent[];

  /**
   * Structured standards. `standards` remains as a backwards-compatible
   * human-readable summary for the current UI.
   */
  standardGroups?: TestStandardGroup[];

  standards?: string[];
  milestones?: string[];
  components?: string[];
  practiceRoutines?: {
    name: string;
    description: string;
    steps: string[];
  }[];
  adaptationTips?: string[];
}

export const tests: TestItem[] = [
  {
    id: 'afpt',
    slug: 'afpt',
    title: 'U.S. Army\nPhysical Fitness Test (APFT)',
    displayTitleLines: [
      'U.S. Army',
      'Physical Fitness Test (Legacy)'
    ],
    short: 'The classic U.S. fitness test (push-up, sit-up and 2-mile-run) retained as a historical benchmark.',
    overview:
      'The Army Physical Fitness Test (APFT) was the U.S. Army fitness test built around push-ups, sit-ups and a 2-mile run. It is retained here as a legacy benchmark rather than a current U.S. Army test. The existing route ID and slug remain "afpt" for compatibility.',
    country: 'United States',
    organization: 'U.S. Army',
    domain: 'military',
    testType: ['general-fitness', 'benchmark'],
    status: 'legacy',
    collections: ['general-fitness', 'running-aerobic', 'strength-work-capacity', 'legacy'],
    capabilities: ['aerobic-endurance', 'upper-body-push', 'trunk-endurance'],
    equipment: ['measured-course', 'stopwatch'],
    administration: {
      selfTestable: true,
      reproducibility: 'fully-reproducible',
      environments: ['outdoor', 'track', 'indoor'],
      officialSetupRequired: false,
      officialResultRequiresAdministration: false,
      supervision: 'not-required',
      notes: ['Useful as a historical self-benchmark, but no longer a current U.S. Army fitness qualification.']
    },
    featuredMetric: {
      label: 'Core benchmark',
      value: '2-mile run',
      detail: 'plus 2-minute push-ups and sit-ups'
    },
    scoringMode: 'scored',
    nativeUnits: 'imperial',
    searchTerms: ['APFT', 'Army Physical Fitness Test', '2-mile run', 'push-ups', 'sit-ups'],
    sourceStatus: 'Historical benchmark; not a current U.S. Army fitness test.',
    events: [
      { name: '2-mile run', category: 'aerobic endurance', official: true },
      { name: 'Push-ups', category: 'upper-body muscular endurance', official: true },
      { name: 'Sit-ups', category: 'core muscular endurance', official: true }
    ],
    standardGroups: [
      {
        name: 'Legacy APFT structure',
        kind: 'legacy-standard',
        standards: [
          'Push-ups: maximum repetitions in 2 minutes',
          'Sit-ups: maximum repetitions in 2 minutes',
          '2-mile run: timed'
        ]
      }
    ],
    components: [
      '2-mile run (cardiovascular endurance)',
      'Push-up test (upper body endurance)',
      'Sit-up test (core strength/endurance)',
      'Authorized alternate aerobic events historically existed for eligible soldiers with permanent medical profiles'
    ],
    standards: [
      'Legacy APFT standards varied by age and sex',
      'Push-ups: maximum repetitions in 2 minutes',
      'Sit-ups: maximum repetitions in 2 minutes',
      '2-mile run: time standard'
    ],
    milestones: [
      'Baseline test to determine starting fitness',
      '6-week practice cycle focusing on weak components',
      'Pre-test taper and strategies'
    ],
    practiceRoutines: [
      {
        name: 'Run Improvement Plan',
        description: 'Suggested interval training to improve 2-mile run time.',
        steps: [
          'Warm-up: 5-10 minutes light jogging',
          '4 x 400m at goal pace with 90s rest',
          'Cool-down: 5-10 minutes walking',
          'Progress to 800m repeats in week 3-4'
        ]
      },
      {
        name: 'Push-up Progression',
        description: 'Suggested upper-body endurance work for the push-up event.',
        steps: [
          'Baseline: max push-ups in 2 minutes',
          'Use submaximal sets with repeatable form',
          'Increase weekly volume gradually',
          'Retest periodically rather than daily'
        ]
      }
    ],
    adaptationTips: [
      'Treat APFT as a historical benchmark rather than a current U.S. Army qualification',
      'Add short run segments to ruck training only when they fit the training objective',
      'Use bodyweight push-up and trunk work separately from heavy rucking when form deteriorates',
      'Periodize training rather than repeatedly performing maximal tests'
    ]
  },
  {
    id: 'ubbr',
    slug: 'ubbr',
    title: 'Upper Body Round Robin (UBRR)',
    displayTitleLines: [
      'Upper Body Round Robin',
      'UBBR Custom Benchmark'
    ],
    short: 'A reproducible custom upper-body and carry circuit retained as a general rucking-readiness benchmark.',
    overview:
      'This entry is a custom benchmark from the existing application rather than a verified official military or law-enforcement UBRR protocol. It combines pushing, pulling, trunk endurance and loaded carries and is retained for continuity without presenting it as an official selection standard.',
    domain: 'civilian',
    testType: ['benchmark', 'custom'],
    status: 'custom',
    collections: ['strength-work-capacity', 'custom-practice'],
    capabilities: ['upper-body-push', 'upper-body-pull', 'trunk-endurance', 'grip-strength', 'loaded-carry', 'work-capacity'],
    equipment: ['free-weights', 'stopwatch'],
    administration: {
      selfTestable: true,
      reproducibility: 'fully-reproducible',
      environments: ['indoor', 'outdoor', 'gym'],
      officialSetupRequired: false,
      officialResultRequiresAdministration: false,
      supervision: 'not-required',
      notes: ['Application-defined benchmark; record load and scaling to preserve comparability.']
    },
    featuredMetric: {
      label: 'Benchmark format',
      value: '3 rounds for time',
      detail: 'push, pull, plank and 40m loaded carry'
    },
    scoringMode: 'custom',
    nativeUnits: 'metric',
    searchTerms: ['UBBR', 'upper body round robin', 'farmer carry', 'push-ups', 'inverted rows', 'plank'],
    sourceStatus: 'Application-defined benchmark; not represented here as an official external standard.',
    events: [
      { name: 'Push-up station', category: 'upper-body endurance', official: false },
      { name: 'Inverted row station', category: 'upper-body pulling endurance', official: false },
      { name: 'Plank hold', category: 'trunk endurance', official: false },
      { name: 'Farmer carry', category: 'grip and loaded carry', official: false }
    ],
    standardGroups: [
      {
        name: 'Application-defined circuit',
        kind: 'custom-standard',
        standards: [
          '3 rounds for time',
          'Each round: 10 push-ups, 8 inverted rows, 30-second plank, 40m farmer carry',
          'Scaling may be used for training, but scaled results should not be compared directly with unscaled results'
        ]
      }
    ],
    components: [
      'Push-up station',
      'Inverted row station',
      'Plank hold',
      'Farmer carry',
      'Defined recovery between rounds'
    ],
    standards: [
      'Custom benchmark: 3 rounds for time of 10 push-ups, 8 inverted rows, 30s plank and 40m farmer carry',
      'Record load and any scaling alongside the result'
    ],
    milestones: [
      'Establish a repeatable baseline',
      'Run a 4-week strength/work-capacity block',
      'Retest with the same loads, movement standards and course'
    ],
    practiceRoutines: [
      {
        name: 'Circuit Conditioning',
        description: 'Practice the custom circuit while preserving movement quality.',
        steps: [
          'Perform each station with repeatable form',
          'Use controlled recovery between stations while learning the circuit',
          'Complete 2-3 rounds and track total time',
          'Increase load only when movement quality remains stable'
        ]
      },
      {
        name: 'Strength Base Builder',
        description: 'Build foundational capacity for the circuit.',
        steps: [
          'Push: 3x8-12 push-ups or presses',
          'Pull: 3x8-12 rows or pull-ups',
          'Core: 3x30-60s plank variations',
          'Carry: 3x40m farmer carries with progressive load'
        ]
      }
    ],
    adaptationTips: [
      'Keep the benchmark protocol unchanged when comparing results over time',
      'Record farmer-carry load as part of every result',
      'Do not describe a scaled version as directly equivalent to the reference circuit',
      'Use the circuit as a benchmark, not as proof of occupational qualification'
    ]
  },
  {
    id: 'pfq',
    slug: 'pfq',
    title: 'National Tactical Officers Association\nSWAT Physical Fitness Qualification',
    displayTitle: 'SWAT Physical Fitness Qualification (PFQ)',
    displayTitleLines: [
      'NTOA Physical Fitness Qualification',
      'SWAT Entry Standards'
    ],
    short: 'The NTOA SWAT PFQ: five scored evolutions covering running, loaded movement, burpees, squats and strict pull-ups.',
    overview:
      'The National Tactical Officers Association (NTOA) Physical Fitness Qualification (PFQ) is a standardized five-event fitness test intended to measure operational capacity and capability. The evolutions are performed in order with three minutes of recovery between tests. NTOA uses the same standard regardless of age, gender or rank. A zero-point score on any evolution is disqualifying.',
    country: 'United States',
    organization: 'National Tactical Officers Association (NTOA)',
    domain: 'law-enforcement',
    testType: ['qualification', 'occupational'],
    status: 'current',
    collections: ['tactical-occupational', 'strength-work-capacity', 'running-aerobic', 'loaded-endurance'],
    capabilities: ['aerobic-endurance', 'speed', 'loaded-carry', 'work-capacity', 'upper-body-pull', 'lower-body-strength'],
    equipment: ['measured-course', 'stopwatch', 'weighted-vest', 'hand-loads', 'gas-mask', 'pull-up-bar', 'boots', 'uniform'],
    administration: {
      selfTestable: true,
      reproducibility: 'reproducible-with-equipment',
      environments: ['outdoor', 'track', 'mixed'],
      officialSetupRequired: true,
      officialResultRequiresAdministration: true,
      supervision: 'recommended',
      notes: ['Comparable PFQ results require the prescribed loads, order, recovery periods and movement standards.']
    },
    featuredMetric: {
      label: 'Pass standard',
      value: '30+ points',
      detail: 'with no zero-point event'
    },
    scoringMode: 'scored',
    nativeUnits: 'mixed',
    searchTerms: ['PFQ', 'NTOA PFQ', 'SWAT fitness', '800m', '400m loaded run', 'burpees', 'strict pull-ups'],
    sourceStatus: 'Current public NTOA PFQ specification.',
    officialSources: [
      {
        label: 'NTOA Physical Fitness Qualification',
        url: 'https://www.ntoa.org/pfq/',
        authority: 'official',
        verifiedOn: '2026-10-04'
      }
    ],
    events: [
      { name: '800m run', category: 'aerobic/anaerobic running', official: true },
      { name: '400m loaded run', category: 'loaded work capacity', official: true },
      { name: '3-minute burpees', category: 'whole-body work capacity', official: true },
      { name: '2-minute loaded squats', category: 'lower-body muscular endurance', official: true },
      { name: '1-minute strict pull-ups', category: 'relative upper-body strength/endurance', official: true }
    ],
    standardGroups: [
      {
        name: 'PFQ official qualification rules',
        kind: 'official-pass-standard',
        standards: [
          'Five events are completed in the prescribed order with 3 minutes recovery between tests',
          'A zero-point result in any event is disqualifying',
          'Minimum passing total: 30 points, provided no event is failed'
        ]
      },
      {
        name: 'PFQ baseline scoring',
        kind: 'official-scoring-scale',
        standards: [
          '800m: <=3:14 = 10; 3:15-3:29 = 8; 3:30-3:44 = 6; 3:45-3:59 = 4; 4:00-4:29 = 2; >=4:30 = 0',
          '400m loaded: <=2:44 = 10; 2:45-2:59 = 8; 3:00-3:14 = 6; 3:15-3:29 = 4; 3:30-3:44 = 2; >=3:45 = 0',
          'Burpees / 3:00: 50+ = 10; 46-49 = 8; 43-45 = 6; 40-42 = 4; 38-39 = 2; <=37 = 0',
          'Squats / 2:00: 75+ = 10; 73-74 = 8; 70-72 = 6; 67-69 = 4; 64-66 = 2; <=63 = 0',
          'Strict pull-ups / 1:00: 20+ = 10; 18-19 = 8; 16-17 = 6; 14-15 = 4; 12-13 = 2; <=11 = 0'
        ]
      }
    ],
    components: [
      '800m run — slick, in training uniform and boots',
      '400m loaded run — carrying 25 lb in each hand, wearing a 20 lb vest/carrier and a gas mask without filter',
      'Burpees — 3 minutes, as many repetitions as possible, performed slick',
      'Squats — 2 minutes, as many repetitions as possible, wearing a 20 lb vest/kit and gas mask without filter',
      'Strict pull-ups — 1 minute, as many repetitions as possible, performed slick; first 5 must be consecutive and unbroken'
    ],
    standards: [
      'Five tests total; 3 minutes recovery between tests; zero points on any test = disqualification',
      'Minimum passing score: 30 points provided no evolution is failed',
      'PFQ baseline scoring provides up to 50 points before extra credit',
      'Strict pull-ups require full arm extension and chin above the bar; no kipping, jumping or butterfly repetitions'
    ],
    milestones: [
      'Run the full five-event sequence once to establish a baseline score',
      'Reach a non-zero score in every evolution before treating total score as the primary target',
      'Build toward at least 30 total points with no failed evolution',
      'Progress toward 50 baseline points, then track extra-credit performance separately'
    ],
    practiceRoutines: [
      {
        name: 'PFQ Event Practice',
        description:
          'Suggested preparation that preserves the official event order and recovery structure without treating practice guidance as an NTOA requirement.',
        steps: [
          'Practice the 800m and loaded 400m as separate quality efforts before combining them',
          'Train burpee and squat technique before adding full-duration AMRAP efforts',
          'Build strict pull-up capacity with full-range repetitions and unbroken sets',
          'Periodically rehearse all five events in official order with exactly 3 minutes of recovery between tests'
        ]
      },
      {
        name: 'Loaded Movement Preparation',
        description: 'Prepare progressively for the PFQ loaded run and squat requirements.',
        steps: [
          'Establish pain-free running and squat mechanics before adding load',
          'Progress vest/carrier loading gradually toward 20 lb',
          'Progress hand carries gradually toward two 25 lb objects',
          'Rehearse the exact test load only after the component loads are well tolerated'
        ]
      }
    ],
    adaptationTips: [
      'Do not substitute ruck weight for the official PFQ loads when recording a comparable PFQ score',
      'Keep strict pull-up practice separate from high-fatigue ruck sessions when grip or shoulder quality deteriorates',
      'Treat the full PFQ as an occasional benchmark; most training should target individual limiting components'
    ]
  },
  {
    id: 'rasp',
    slug: 'rasp',
    title: 'U.S. Army Fitness Standards\nRanger Assessment and Selection Program (RASP)',
    displayTitleLines: [
      'Ranger Assessment and Selection Program',
      'RASP Fitness Standards'
    ],
    short: 'Public RASP entry and completion benchmarks, including calisthenics, running, pull-ups and loaded foot marches.',
    overview:
      'Ranger Assessment and Selection Program (RASP) fitness requirements are best understood as separate entry and completion layers. Publicly available requirements do not describe every selection event. This entry therefore records only published fitness gates and does not imply that self-testing reproduces RASP or predicts selection.',
    country: 'United States',
    organization: 'U.S. Army / 75th Ranger Regiment',
    domain: 'military',
    testType: ['entry', 'selection'],
    status: 'current',
    collections: ['selection-entry', 'loaded-endurance', 'running-aerobic', 'water-swim'],
    capabilities: ['aerobic-endurance', 'loaded-endurance', 'upper-body-push', 'upper-body-pull', 'trunk-endurance', 'swimming', 'water-confidence'],
    equipment: ['measured-course', 'stopwatch', 'ruck', 'pull-up-bar', 'pool', 'weapon-or-equivalent'],
    administration: {
      selfTestable: false,
      reproducibility: 'partial-only',
      environments: ['outdoor', 'track', 'pool', 'mixed'],
      officialSetupRequired: true,
      officialResultRequiresAdministration: true,
      supervision: 'recommended',
      notes: [
        'Individual public fitness gates can be rehearsed, but RASP itself is a selection process and cannot be reproduced as a self-test.',
        'Water-confidence work requires appropriate safety controls.'
      ]
    },
    featuredMetric: {
      label: 'Completion march',
      value: '12 mi · 35 lb · ≤3 h',
      detail: 'one published completion requirement'
    },
    scoringMode: 'pass-fail',
    nativeUnits: 'imperial',
    searchTerms: ['RASP', 'Ranger Assessment and Selection Program', '75th Ranger Regiment', '6-mile ruck', '12-mile ruck', 'Ranger Fitness Test', 'RSAE'],
    sourceStatus: 'Publicly documented fitness gates; not a complete representation of RASP selection.',
    officialSources: [
      {
        label: 'ArmyRanger.com RASP overview',
        url: 'https://armyranger.com/ranger-assessment-and-selection-program/',
        authority: 'secondary',
        verifiedOn: '2026-10-04'
      }
    ],
    events: [
      { name: 'RASP 1 entry calisthenics and 2-mile run', category: 'entry fitness', official: true },
      { name: '6-mile loaded foot march', category: 'loaded endurance', official: true },
      { name: 'Ranger Fitness Test', category: 'completion fitness', official: true },
      { name: '12-mile loaded foot march', category: 'loaded endurance', official: true },
      { name: 'Ranger Swim Ability Evaluation', category: 'water confidence', official: true }
    ],
    standardGroups: [
      {
        name: 'RASP 1 public entry gate',
        kind: 'official-prerequisite',
        standards: [
          '53 push-ups',
          '63 sit-ups',
          '2-mile run in 14:30 or less',
          '4 pull-ups',
          '6-mile ruck with 35 lb rucksack and weapon in under 1 hour 30 minutes'
        ]
      },
      {
        name: 'Published RASP completion fitness requirements',
        kind: 'official-pass-standard',
        standards: [
          'Ranger Fitness Test: 58 push-ups, 69 sit-ups, 5-mile run in 40:00 or less, 6 pull-ups',
          '12-mile foot march with 35 lb rucksack in 3 hours or less',
          'Ranger Swim Ability Evaluation requirements differ by RASP pathway'
        ]
      }
    ],
    components: [
      'RASP 1 entry fitness test: push-ups, sit-ups, 2-mile run and pull-ups',
      'RASP 1 entry loaded movement: 6-mile ruck march with a 35 lb rucksack and weapon',
      'Ranger Fitness Test for RASP completion: push-ups, sit-ups, 5-mile run and pull-ups',
      'RASP completion loaded movement: 12-mile foot march with a 35 lb rucksack',
      'Ranger Swim Ability Evaluation (RSAE)'
    ],
    standards: [
      'RASP 1 entry gate: 53 push-ups, 63 sit-ups, 2-mile run in 14:30 or less, and 4 pull-ups',
      'RASP 1 entry ruck: 6 miles with a 35 lb rucksack and weapon in under 1 hour 30 minutes',
      'RASP completion Ranger Fitness Test: 58 push-ups, 69 sit-ups, 5-mile run in 40:00 or less, and 6 pull-ups',
      'RASP completion foot march: 12 miles in 3 hours or less with a 35 lb rucksack',
      'Public standards are not a complete description of selection'
    ],
    milestones: [
      'Establish an honest baseline for push-ups, sit-ups, pull-ups and 2-mile run performance',
      'Meet the published RASP 1 entry fitness gate before using completion standards as the next benchmark',
      'Build loaded foot-march tolerance progressively through shorter distances before attempting 12 miles',
      'Reach the Ranger Fitness Test completion numbers with margin rather than targeting exact minimums'
    ],
    practiceRoutines: [
      {
        name: 'RASP Entry Benchmark Cycle',
        description: 'Suggested preparation for the published RASP 1 entry fitness gate.',
        steps: [
          'Test push-ups, sit-ups, pull-ups and a 2-mile run to identify the limiting event',
          'Train calisthenics submaximally with strict, repeatable form',
          'Use interval and easy aerobic work to improve the 2-mile run',
          'Progress ruck distance and load gradually toward the 6-mile / 35 lb entry requirement'
        ]
      },
      {
        name: 'RASP Completion Progression',
        description: 'Suggested bridge from the entry gate toward the published completion standards.',
        steps: [
          'Extend aerobic work from 2-mile speed toward sustainable 5-mile pace',
          'Build calisthenics capacity beyond minimum numbers to create reserve under fatigue',
          'Progress loaded foot marches through controlled shorter sessions before 12 miles',
          'Train water confidence only with appropriate qualified supervision'
        ]
      }
    ],
    adaptationTips: [
      'Keep entry standards and RASP completion standards distinct when tracking progress',
      'Do not infer that passing a self-administered benchmark equals selection or qualification for the 75th Ranger Regiment',
      'Use a measured course, verified load and consistent timing if comparing ruck performances over time',
      'Build ruck volume conservatively'
    ]
  },
  {
    id: 'norwegian-armed-forces',
    slug: 'norwegian-armed-forces',
    title: 'Norwegian Armed Forces\nGeneral Physical Tests',
    displayTitleLines: [
      'Norwegian Armed Forces', 
      'General Physical Fitness Test'
    ],
    short: 'Forsvaret’s four core physical tests: 3000m, pull-ups, standing broad jump and 10 kg medicine-ball throw.',
    overview:
      'Norwegian Armed Forces personnel have a test obligation covering 3000m running, pull-ups, standing broad jump and a 10 kg medicine-ball throw. Forsvaret publishes grade scales from 1 to 9. A 20m beep test may be used as an alternative endurance test when conditions are unsuitable for the 3000m.',
    country: 'Norway',
    organization: 'Forsvaret',
    domain: 'military',
    testType: ['general-fitness', 'benchmark'],
    status: 'current',
    collections: ['general-fitness', 'running-aerobic', 'agility-power', 'strength-work-capacity'],
    capabilities: ['aerobic-endurance', 'upper-body-pull', 'relative-strength', 'explosive-power'],
    equipment: ['measured-course', 'stopwatch', 'pull-up-bar', 'medicine-ball-10kg'],
    administration: {
      selfTestable: true,
      reproducibility: 'reproducible-with-equipment',
      environments: ['outdoor', 'track', 'gym', 'mixed'],
      officialSetupRequired: true,
      officialResultRequiresAdministration: true,
      supervision: 'recommended',
      notes: ['A self-test can estimate the published grade, but an official result depends on authorized administration and the correct event variant.']
    },
    featuredMetric: {
      label: 'Test structure',
      value: '4 core events',
      detail: 'published grades 1–9'
    },
    scoringMode: 'graded',
    nativeUnits: 'metric',
    searchTerms: ['Forsvaret', 'Norwegian Armed Forces', '3000m', 'pull-ups', 'standing broad jump', 'medicine-ball throw', 'beep test'],
    sourceStatus: 'Current official Forsvaret test page and scoring tables.',
    officialSources: [
      {
        label: 'Fysiske tester i Forsvaret',
        url: 'https://www.forsvaret.no/krav/fysiske-tester-i-forsvaret',
        authority: 'official',
        verifiedOn: '2026-10-04'
      }
    ],
    events: [
      { name: '3000m run', category: 'aerobic endurance', official: true },
      { name: 'Pull-ups', category: 'upper-body strength/endurance', official: true },
      { name: 'Standing broad jump', category: 'lower-body explosive strength', official: true },
      { name: '10 kg medicine-ball throw', category: 'upper-body explosive strength', official: true },
      { name: '20m beep test', description: 'Alternative endurance test when used by test staff.', category: 'aerobic endurance', official: true }
    ],
    standardGroups: [
      {
        name: '3000m grading scale',
        kind: 'official-scoring-scale',
        standards: [
          'Grade 9: men 12:00 / women 12:00',
          'Grade 8: men 12:30 / women 13:30',
          'Grade 7: men 13:00 / women 14:00',
          'Grade 6: men 13:30 / women 14:30',
          'Grade 5: men 14:00 / women 15:00',
          'Grade 4: men 14:30 / women 15:45',
          'Grade 3: men 15:00 / women 16:30',
          'Grade 2: men 16:30 / women 18:00',
          'Grade 1: men 18:00 / women 20:30'
        ]
      },
      {
        name: 'Standing broad jump grading scale',
        kind: 'official-scoring-scale',
        standards: [
          'Grade 9: men 2.45m / women 2.45m',
          'Grade 8: men 2.35m / women 2.15m',
          'Grade 7: men 2.30m / women 2.05m',
          'Grade 6: men 2.25m / women 1.95m',
          'Grade 5: men 2.20m / women 1.90m',
          'Grade 4: men 2.15m / women 1.80m',
          'Grade 3: men 2.10m / women 1.70m',
          'Grade 2: men 2.00m / women 1.60m',
          'Grade 1: men 1.85m / women 1.45m'
        ]
      },
      {
        name: '10 kg medicine-ball throw grading scale',
        kind: 'official-scoring-scale',
        standards: [
          'Grade 9: men 5.2m / women 5.2m',
          'Grade 8: men 5.0m / women 3.7m',
          'Grade 7: men 4.8m / women 3.5m',
          'Grade 6: men 4.6m / women 3.4m',
          'Grade 5: men 4.4m / women 3.3m',
          'Grade 4: men 4.2m / women 3.2m',
          'Grade 3: men 4.0m / women 3.0m',
          'Grade 2: men 3.8m / women 2.8m',
          'Grade 1: men 3.6m / women 2.5m'
        ]
      },
      {
        name: 'Pull-up grading scale',
        kind: 'official-scoring-scale',
        description: 'An asterisk denotes the horizontal/lying pull-up variant used in the official table.',
        standards: [
          'Grade 9: men 12 / women 12',
          'Grade 8: men 10 / women 3',
          'Grade 7: men 8 / women 1',
          'Grade 6: men 6 / women 10*',
          'Grade 5: men 4 / women 8*',
          'Grade 4: men 2 / women 6*',
          'Grade 3: men 1 / women 4*',
          'Grade 2: men 6* / women 2*',
          'Grade 1: men 3* / women 1*'
        ]
      }
    ],
    components: [
      '3000m run on road, trail or track',
      'Pull-ups; official table includes vertical and horizontal/lying variants',
      'Standing broad jump',
      '10 kg medicine-ball throw; three attempts, best result counts',
      '20m beep test may be used as an alternative endurance test'
    ],
    standards: [
      'Forsvaret publishes grades 1-9 rather than one universal pass mark for every role',
      'Units and education programmes may impose specific minimum grades',
      'Use the official sex-specific tables when recording a Forsvaret grade'
    ],
    milestones: [
      'Record all four core tests to establish a balanced baseline',
      'Reach a consistent grade across all events rather than optimizing only the run',
      'Retest under comparable conditions'
    ],
    practiceRoutines: [
      {
        name: 'Four-event preparation',
        description: 'Suggested preparation for the four core test qualities.',
        steps: [
          'Use aerobic base and interval work for 3000m performance',
          'Train strict pulling strength through full range',
          'Use low-volume high-quality jumps for standing broad jump practice',
          'Practice medicine-ball technique with the official 10 kg implement when appropriate'
        ]
      }
    ],
    adaptationTips: [
      'Do not treat a particular grade as a universal occupational pass standard; requirements differ by role',
      'Record whether the vertical or horizontal pull-up variant was used',
      'Use the official beep-test conversion table only when the beep test is actually administered'
    ]
  },
  {
    id: 'artillerijeger',
    slug: 'artillerijeger',
    title: 'Norwegian Army Forward Observer\nPhysical Entry Requirements',
    displayTitleLines: [
      'Artillerijeger (Norwegian Army Forward Observer)',
      'Physical Entry Requirements'
    ],
    short: 'Norwegian specialist-entry benchmark combining an 8 km / 22 kg pack run, 3000m, calisthenics, power and swimming.',
    overview:
      'Forsvaret publishes physical entry requirements for Artillerijeger applicants. The battery is particularly relevant to rucking because it includes an 8 km pack run with a 22 kg rucksack alongside running, calisthenics, explosive-strength and swimming requirements. Forsvaret notes that further tests and requirements occur during the training year.',
    country: 'Norway',
    organization: 'Forsvaret',
    domain: 'military',
    testType: ['entry', 'selection'],
    status: 'current',
    collections: ['selection-entry', 'loaded-endurance', 'running-aerobic', 'water-swim', 'agility-power'],
    capabilities: ['loaded-endurance', 'aerobic-endurance', 'upper-body-push', 'upper-body-pull', 'relative-strength', 'explosive-power', 'swimming'],
    equipment: ['measured-course', 'stopwatch', 'ruck', 'pull-up-bar', 'medicine-ball-10kg', 'pool'],
    administration: {
      selfTestable: true,
      reproducibility: 'reproducible-with-equipment',
      environments: ['outdoor', 'track', 'gym', 'pool', 'mixed'],
      officialSetupRequired: true,
      officialResultRequiresAdministration: true,
      supervision: 'recommended',
      notes: ['The published entry battery can be approximated closely, but it is not the complete Artillerijeger selection process.']
    },
    featuredMetric: {
      label: 'Loaded benchmark',
      value: '8 km · 22 kg · ≤52:00',
      detail: 'plus run, strength/power and swim requirements'
    },
    scoringMode: 'pass-fail',
    nativeUnits: 'metric',
    searchTerms: ['Artillerijeger', 'Forsvaret', '8 km pack run', '22 kg ruck', '3000m', '400m swim'],
    sourceStatus: 'Current official public entry requirements; not the complete selection process.',
    officialSources: [
      {
        label: 'Artillerijeger',
        url: 'https://www.forsvaret.no/utdanning/utdanninger/artillerijeger',
        authority: 'official',
        verifiedOn: '2026-10-04'
      }
    ],
    events: [
      { name: '8 km pack run', category: 'loaded endurance', official: true },
      { name: '3000m road run', category: 'aerobic endurance', official: true },
      { name: 'Push-ups', category: 'upper-body endurance', official: true },
      { name: 'Pull-ups', category: 'relative upper-body strength', official: true },
      { name: 'Medicine-ball throw', category: 'explosive strength', official: true },
      { name: 'Standing broad jump', category: 'explosive strength', official: true },
      { name: '400m swim', category: 'swimming', official: true }
    ],
    standardGroups: [
      {
        name: 'Published entry requirements',
        kind: 'official-prerequisite',
        standards: [
          '8 km pack run with 22 kg rucksack: <=52:00',
          '3000m road run: <=12:30',
          'Push-ups: 30',
          'Pull-ups: 6',
          'Medicine-ball throw: >=4.6m',
          'Standing broad jump: >=2.25m',
          '400m swim: pass'
        ]
      }
    ],
    components: [
      '8 km loaded pack run with 22 kg',
      '3000m road run',
      'Push-ups',
      'Pull-ups',
      'Medicine-ball throw',
      'Standing broad jump',
      '400m swim'
    ],
    standards: [
      '8 km / 22 kg <=52:00',
      '3000m <=12:30',
      '30 push-ups and 6 pull-ups',
      'Medicine-ball throw >=4.6m and standing broad jump >=2.25m',
      '400m swim: pass'
    ],
    milestones: [
      'Meet the unloaded 3000m standard before using the 8 km pack run as the main benchmark',
      'Build 22 kg load tolerance progressively',
      'Achieve all strength/power minimums independently',
      'Rehearse the full battery only after component readiness'
    ],
    practiceRoutines: [
      {
        name: 'Loaded endurance progression',
        description: 'Suggested preparation for the 8 km / 22 kg event.',
        steps: [
          'Build walking and easy rucking volume before adding pace',
          'Increase either load, distance or pace at one time where practical',
          'Use varied terrain as Forsvaret recommends, while keeping benchmark attempts on a repeatable route',
          'Reserve full 8 km / 22 kg timed attempts for periodic checks rather than routine training'
        ]
      }
    ],
    adaptationTips: [
      'Forsvaret explicitly states that additional tests and requirements occur during the training year',
      'Passing these published numbers is not equivalent to passing selection',
      'Use measured load and distance when comparing ruck performance'
    ]
  },
  {
    id: 'nsw-police-pct',
    slug: 'nsw-police-pct',
    title: 'New South Wales Police\nPhysical Capacity Test (PCT)',
    displayTitle: 'AUS/NSW Police PCT',
    displayTitleLines: [
      'New South Wales (NSW) Police Force',
      'Physical Capacity Test (PCT)'
    ],
    short: 'Australian police-entry battery covering grip, trunk endurance, power, push-ups, agility and aerobic fitness.',
    overview:
      'New South Wales Police uses six Physical Capacity Tests during recruitment: handgrip, prone bridge, vertical jump, push-ups, Illinois agility and a 20m multistage fitness test. NSW Police publishes explicit minimum standards and permitted attempts.',
    country: 'Australia',
    organization: 'New South Wales Police Force',
    domain: 'law-enforcement',
    testType: ['entry', 'occupational'],
    status: 'current',
    collections: ['tactical-occupational', 'general-fitness', 'running-aerobic', 'agility-power', 'strength-work-capacity'],
    capabilities: ['grip-strength', 'trunk-endurance', 'explosive-power', 'upper-body-push', 'agility', 'aerobic-endurance'],
    equipment: ['grip-dynamometer', 'cones', 'audio-shuttle-test', 'stopwatch'],
    administration: {
      selfTestable: true,
      reproducibility: 'reproducible-with-equipment',
      environments: ['indoor', 'outdoor', 'gym', 'mixed'],
      officialSetupRequired: true,
      officialResultRequiresAdministration: true,
      supervision: 'recommended',
      notes: ['Comparable results require a calibrated grip dynamometer, correct Illinois agility layout and the prescribed multistage fitness test.']
    },
    featuredMetric: {
      label: 'Test structure',
      value: '6-event battery',
      detail: 'all published minimums must be met'
    },
    scoringMode: 'pass-fail',
    nativeUnits: 'metric',
    searchTerms: ['NSW Police', 'PCT', 'Physical Capacity Test', 'handgrip', 'prone bridge', 'vertical jump', 'Illinois agility', 'beep test'],
    sourceStatus: 'Current official NSW Police recruitment fitness standard.',
    officialSources: [
      {
        label: 'NSW Police Recruitment — Fitness',
        url: 'https://www.police.nsw.gov.au/recruitment/application_process/fitness',
        authority: 'official',
        verifiedOn: '2026-10-04'
      }
    ],
    events: [
      { name: 'Handgrip strength', category: 'grip strength', official: true },
      { name: 'Prone bridge', category: 'trunk endurance', official: true },
      { name: 'Vertical jump', category: 'lower-body power', official: true },
      { name: 'Push-ups', category: 'upper-body endurance', official: true },
      { name: 'Illinois agility test', category: 'agility', official: true },
      { name: '20m multistage fitness test', category: 'aerobic endurance', official: true }
    ],
    standardGroups: [
      {
        name: 'Official minimum standards',
        kind: 'official-pass-standard',
        standards: [
          'Handgrip: >=30 kg each hand — 2 attempts',
          'Prone bridge: >=90 seconds — 1 attempt',
          'Vertical jump: >=30 cm — 2 attempts',
          'Push-ups: >=25 — 1 attempt',
          'Illinois agility: <=20.0 seconds — 2 attempts',
          'Multistage fitness test: >=level 7.1 — 1 attempt'
        ]
      }
    ],
    components: [
      'Handgrip strength',
      '90-second prone bridge',
      'Vertical jump',
      'Push-ups',
      'Illinois agility course',
      '20m multistage fitness / beep test'
    ],
    standards: [
      '30 kg grip in each hand',
      '90-second prone bridge',
      '30 cm or greater vertical jump',
      '25 push-ups',
      'Illinois agility <=20 seconds',
      'Multistage fitness >=level 7.1'
    ],
    milestones: [
      'Reach the minimum standard in every event independently',
      'Rehearse the complete six-event battery',
      'Build a margin above one-attempt events before formal testing'
    ],
    practiceRoutines: [
      {
        name: 'PCT balanced preparation',
        description: 'Suggested preparation across the six tested qualities.',
        steps: [
          'Train grip bilaterally and record each hand separately',
          'Build trunk endurance with strict plank position',
          'Use low-volume jump practice for power',
          'Practice the exact Illinois course layout before timed attempts',
          'Use progressive shuttle-running exposure before full beep tests'
        ]
      }
    ],
    adaptationTips: [
      'The PCT is a useful civilian benchmark because it samples six different physical qualities',
      'For comparable results, reproduce the Illinois course dimensions and authorized multistage recording',
      'Record failed attempts as well as best results when using the test for progress tracking'
    ]
  },
  {
    id: 'danish-police',
    slug: 'danish-police',
    title: 'Danish Police\nPhysical Admission Test',
    displayTitle: 'DK Police Admission Test',
    displayTitleLines: [
      'Danish Police',
      'Physical Admission Test'
    ],
    short: 'Six-part police admission test covering warm-up completion, agility, broad jump, pulling, bench press and 2400m.',
    overview:
      'Politiskolen’s physical admission test consists of six parts performed as one test sequence: a prescribed warm-up, speed/agility test, standing long jump, body raises, bench press and 2400m run. All six must be passed. The published minimums differ for men and women.',
    country: 'Denmark',
    organization: 'Politiskolen / Politi',
    domain: 'law-enforcement',
    testType: ['entry', 'occupational'],
    status: 'current',
    collections: ['tactical-occupational', 'selection-entry', 'running-aerobic', 'agility-power', 'strength-work-capacity'],
    capabilities: ['speed', 'agility', 'explosive-power', 'upper-body-pull', 'upper-body-push', 'aerobic-endurance'],
    equipment: ['cones', 'bench-press', 'measured-course', 'stopwatch'],
    administration: {
      selfTestable: true,
      reproducibility: 'reproducible-with-equipment',
      environments: ['indoor', 'outdoor', 'gym', 'mixed'],
      officialSetupRequired: true,
      officialResultRequiresAdministration: true,
      supervision: 'recommended',
      notes: ['The official sequence, agility layout, movement standards and sex-specific minimums matter for comparability.']
    },
    featuredMetric: {
      label: 'Pass rule',
      value: '6 tests · all pass',
      detail: 'sex-specific published minimums'
    },
    scoringMode: 'pass-fail',
    nativeUnits: 'metric',
    searchTerms: ['Danish Police', 'Politiskolen', 'fysisk prøve', '2400m', 'body raises', 'bench press', 'standing long jump', 'agility'],
    sourceStatus: 'Current official Danish Police admission standards.',
    officialSources: [
      {
        label: 'Fysisk prøve for mænd',
        url: 'https://politi.dk/politiskolen/adgangskrav-ansoegning-og-proeveforloeb/fysisk-proeve-for-maend',
        authority: 'official',
        verifiedOn: '2026-10-04'
      },
      {
        label: 'Fysisk prøve for kvinder',
        url: 'https://politi.dk/politiskolen/adgangskrav-ansoegning-og-proeveforloeb/fysisk-proeve-for-kvinder',
        authority: 'official',
        verifiedOn: '2026-10-04'
      }
    ],
    events: [
      { name: 'Prescribed warm-up test', category: 'general movement/work capacity', official: true },
      { name: 'Figure-eight speed test', category: 'speed/agility', official: true },
      { name: 'Standing long jump', category: 'lower-body power', official: true },
      { name: 'Body raises', category: 'upper-body pulling endurance', official: true },
      { name: 'Bench press', category: 'upper-body strength/endurance', official: true },
      { name: '2400m run', category: 'aerobic endurance', official: true }
    ],
    standardGroups: [
      {
        name: 'Men — minimum pass standards',
        kind: 'official-pass-standard',
        standards: [
          'Complete the prescribed warm-up test',
          'Figure-eight speed test: <=17.5 seconds',
          'Standing long jump: >=210 cm',
          'Body raises: >=4 approved repetitions',
          'Bench press: >=10 approved repetitions at 50 kg total load',
          '2400m: <=12:00'
        ]
      },
      {
        name: 'Women — minimum pass standards',
        kind: 'official-pass-standard',
        standards: [
          'Complete the prescribed warm-up test',
          'Figure-eight speed test: <=18.7 seconds',
          'Standing long jump: >=160 cm',
          'Body raises: >=5 approved repetitions',
          'Bench press: >=10 approved repetitions at 30 kg total load',
          '2400m: <=13:30'
        ]
      }
    ],
    components: [
      'Prescribed approximately 15-minute warm-up programme',
      'Figure-eight speed test around cones 13.4m apart, completed 2.25 times',
      'Standing long jump',
      'Body raises',
      'Bench press',
      '2400m run'
    ],
    standards: [
      'All six tests must be passed',
      'Men: speed <=17.5s; long jump >=210cm; >=4 body raises; 10x50kg bench; 2400m <=12:00',
      'Women: speed <=18.7s; long jump >=160cm; >=5 body raises; 10x30kg bench; 2400m <=13:30'
    ],
    milestones: [
      'Meet every individual minimum before full-sequence rehearsal',
      'Practice the agility route exactly',
      'Rehearse the sequence so the 2400m is performed after preceding tests'
    ],
    practiceRoutines: [
      {
        name: 'Sequence preparation',
        description: 'Suggested practice for a test where accumulated fatigue matters.',
        steps: [
          'Train each event individually until comfortably above minimum',
          'Practice the figure-eight course using official dimensions',
          'Combine jump, pulling and bench work before easy running',
          'Periodically rehearse the sequence ending with 2400m'
        ]
      }
    ],
    adaptationTips: [
      'Do not compare male and female admission standards as if they are one common scale',
      'The body-raise movement should be practiced to the official demonstration standard',
      'For benchmarking, record the exact bench load and approved repetitions'
    ]
  },
  {
    id: 'swedish-ni',
    slug: 'swedish-ni',
    title: 'Swedish National Intervention Unit\nPhysical Benchmarks',
    displayTitle: 'Swedish Police NI Benchmarks',
    displayTitleLines: [
      'Swedish Police',
      'Nationella insatsstyrkan (NI)',
      'Physical Benchmarks'
    ],
    short: 'Published Nationella insatsstyrkan (NI) reference ranges for weighted chins/dips, deadlift, rope climb, agility and high aerobic performance.',
    overview:
      'Swedish Police publishes physical reference ranges for applicants to Nationella insatsstyrkan (NI). The authority explicitly describes these as low-to-competitive indicative performances used in a ranked selection context, not simple universal pass/fail thresholds. That distinction is preserved here.',
    country: 'Sweden',
    organization: 'Polismyndigheten — Nationella insatsstyrkan',
    domain: 'law-enforcement',
    testType: ['selection', 'occupational'],
    status: 'current',
    collections: ['tactical-occupational', 'selection-entry', 'strength-work-capacity', 'running-aerobic', 'agility-power'],
    capabilities: ['relative-strength', 'absolute-strength', 'upper-body-pull', 'upper-body-push', 'grip-strength', 'agility', 'coordination', 'aerobic-endurance'],
    equipment: ['pull-up-bar', 'dip-bars', 'barbell', 'rope', 'cones', 'audio-shuttle-test', 'measured-course', 'stopwatch'],
    administration: {
      selfTestable: true,
      reproducibility: 'reproducible-with-equipment',
      environments: ['gym', 'indoor', 'outdoor', 'mixed'],
      officialSetupRequired: true,
      officialResultRequiresAdministration: true,
      supervision: 'recommended',
      notes: ['The published figures are indicative low-to-competitive ranges, not universal pass thresholds and not a reproduction of NI selection.']
    },
    featuredMetric: {
      label: 'Distinctive benchmark',
      value: '+25 kg chins & dips',
      detail: 'within a broader strength, agility and aerobic battery'
    },
    scoringMode: 'indicative',
    nativeUnits: 'metric',
    searchTerms: ['Nationella insatsstyrkan', 'NI', 'Swedish Police', 'weighted chins', 'weighted dips', 'Harres', 'beep test', 'Cooper test'],
    sourceStatus: 'Current official indicative performance ranges; not universal pass thresholds.',
    officialSources: [
      {
        label: 'Nationella insatsstyrkan',
        url: 'https://polisen.se/jobb-och-utbildning/jobba-hos-polisen/jobb-insatsstyrkan/',
        authority: 'official',
        verifiedOn: '2026-10-04'
      }
    ],
    events: [
      { name: 'Weighted chins +25 kg', category: 'relative pulling strength', official: true },
      { name: 'Weighted dips +25 kg', category: 'relative pushing strength', official: true },
      { name: 'Deadlift 120 kg', category: 'absolute strength/endurance', official: true },
      { name: '5m rope climb, arms only', category: 'upper-body pulling/grip', official: true },
      { name: 'Harres test', category: 'agility/coordination', official: true },
      { name: 'Beep test', category: 'aerobic endurance', official: true },
      { name: 'Cooper test / 2800m reference', category: 'aerobic endurance', official: true }
    ],
    standardGroups: [
      {
        name: 'Official indicative low-to-competitive ranges',
        kind: 'indicative-benchmark',
        description:
          'Polisen states that maximal performances are tested and these figures are reference ranges from low to competitive, not universal pass marks.',
        standards: [
          'Chins +25 kg: 3-5 repetitions',
          'Dips +25 kg: 6-10 repetitions',
          'Deadlift 120 kg: 6-10 repetitions',
          '5m rope climb using arms only: as fast as possible',
          'Harres test: approximately 13s to 11s',
          'Beep test: approximately level 11.5 to level 14',
          'Cooper/2800m reference: approximately 12:00 to 10:30'
        ]
      }
    ],
    components: [
      'Weighted chins with +25 kg',
      'Weighted dips with +25 kg',
      '120 kg deadlift repetitions',
      '5m rope climb using arms only',
      'Harres agility test',
      'Beep test',
      'Cooper running benchmark'
    ],
    standards: [
      'These are indicative low-to-competitive ranges, not simple pass/fail thresholds',
      'Chins +25kg: 3-5; dips +25kg: 6-10; deadlift 120kg: 6-10',
      '5m arms-only rope climb: fastest possible',
      'Harres: ~13-11s; beep test: ~11.5-14; 2800m: ~12:00-10:30'
    ],
    milestones: [
      'Reach the lower published reference range in each measurable event',
      'Remove major weak links before chasing competitive-range numbers',
      'Track both strength and aerobic performance because NI notes aerobic capacity is commonly limiting'
    ],
    practiceRoutines: [
      {
        name: 'Balanced NI-reference preparation',
        description: 'Suggested training toward the published reference ranges, not a replica of NI selection.',
        steps: [
          'Establish safe unweighted chin and dip capacity before external loading',
          'Build deadlift technique and strength progressively',
          'Practice rope technique before maximal timed climbing',
          'Train agility separately from fatigue sessions',
          'Develop aerobic capacity through both steady and interval work'
        ]
      }
    ],
    adaptationTips: [
      'Do not label the lower end of a published range as an official pass threshold',
      'Passing self-administered versions does not reproduce NI selection',
      'Weighted calisthenics and rope work require appropriate equipment and progression'
    ]
  },
  {
    id: 'danish-military-level-5',
    slug: 'danish-military-level-5',
    title: 'Danish Armed Forces\nPhysical Test — Level 5',
    displayTitle: 'DK Military Level 5 Test',
    displayTitleLines: [
      'Danish Armed Forces',
      'Physical Test — Level 5'
    ],
    short: 'Top tier of Denmark’s published Level 1-5 military admission-test system, combining a 12-minute run and strength circuit.',
    overview:
      'The Danish Armed Forces uses a five-level physical-test system for education and selection. Levels 2-5 use a 12-minute run followed directly by four strength exercises: weighted split squats, dips, pull-ups and burpees. The official page describes ranges across Levels 2-5; this entry represents Level 5 as the high-end benchmark and avoids inventing table values that are not exposed as text on the current page.',
    country: 'Denmark',
    organization: 'Forsvaret',
    domain: 'military',
    testType: ['entry', 'general-fitness', 'benchmark'],
    status: 'current',
    collections: ['general-fitness', 'selection-entry', 'running-aerobic', 'strength-work-capacity'],
    capabilities: ['aerobic-endurance', 'lower-body-strength', 'upper-body-push', 'upper-body-pull', 'relative-strength', 'work-capacity'],
    equipment: ['measured-course', 'stopwatch', 'free-weights', 'dip-bars', 'pull-up-bar'],
    administration: {
      selfTestable: true,
      reproducibility: 'partial-only',
      environments: ['outdoor', 'track', 'gym', 'mixed'],
      officialSetupRequired: true,
      officialResultRequiresAdministration: true,
      supervision: 'recommended',
      notes: ['The current data records the official Level 2–5 framework but not every exact Level 5 table value; use the current official table for formal comparison.']
    },
    featuredMetric: {
      label: 'Test format',
      value: '12-min run + 4 strength events',
      detail: 'Level 5 is the highest published tier'
    },
    scoringMode: 'graded',
    nativeUnits: 'metric',
    searchTerms: ['Danish Armed Forces', 'Forsvaret', 'Level 5', 'niveau 5', '12-minute run', 'split squat', 'dips', 'pull-ups', 'burpees'],
    sourceStatus:
      'Current official Level 1-5 framework. Exact Level 5 mapping should be read from the official table/image when required; only text-supported values are encoded here.',
    officialSources: [
      {
        label: 'Fysisk test niveau 1-5',
        url: 'https://karriere.forsvaret.dk/uddannelse/afproevning/fysisk-test-niveau-1-5/',
        authority: 'official',
        verifiedOn: '2026-10-04'
      }
    ],
    events: [
      { name: '12-minute run', category: 'aerobic endurance', official: true },
      { name: 'Weighted split squat', category: 'lower-body strength/endurance', official: true },
      { name: 'Dips', category: 'upper-body pushing strength', official: true },
      { name: 'Pull-ups', category: 'upper-body pulling strength', official: true },
      { name: 'Burpees', category: 'whole-body work capacity', official: true }
    ],
    standardGroups: [
      {
        name: 'Official Level 2-5 framework',
        kind: 'official-scoring-scale',
        standards: [
          '12-minute run requirement across Levels 2-5: 2400-2900m depending on required level',
          'Weighted split squat: 3 x 15 repetitions with 5, 10, 15 or 20 kg depending on level',
          'Dips: prescribed sets/repetitions and, where applicable, additional load according to level',
          'Pull-ups: prescribed sets/repetitions and, where applicable, additional load according to level',
          'Burpees: 20, 25, 30 or 35 repetitions depending on level',
          'Running is completed before the strength test'
        ]
      }
    ],
    components: [
      '12-minute run',
      '3 x 15 weighted split squats',
      'Dips',
      'Pull-ups',
      'Burpees'
    ],
    standards: [
      'Level 2-5 running requirements span 2400-2900m in 12 minutes',
      'Level 2-5 split-squat loads span 5-20 kg for 3x15',
      'Level 2-5 burpee requirements span 20-35 repetitions',
      'Use the current official table for exact Level 5 dip/pull-up/loading mapping'
    ],
    milestones: [
      'Establish current level using the complete official table',
      'Progress one tier at a time rather than treating Level 5 as a beginner target',
      'Rehearse strength work after the 12-minute run'
    ],
    practiceRoutines: [
      {
        name: 'Level progression',
        description: 'Suggested progression through the published test structure.',
        steps: [
          'Build 12-minute run distance while retaining strength quality',
          'Progress split-squat load only after completing prescribed volume',
          'Build strict dip and pull-up strength through full range',
          'Practice burpees after preceding strength work to reflect test fatigue'
        ]
      }
    ],
    adaptationTips: [
      'Different Danish military programmes require different physical-test levels',
      'Do not infer an exact Level 5 number from the published Level 2-5 range unless verified against the current official table',
      'Jægerkorpset specifically uses Level 5 as a stop test in first and second selection'
    ]
  },
  {
    id: 'jaegerkorpset',
    slug: 'jaegerkorpset',
    title: 'Danish Army Ranger\nPhysical Selection Prerequisites',
    displayTitle: 'Jægerkorpset Physical Selection Prerequisites',
    displayTitleLines: [
      'Danish Armed Forces - Jægerkorpset (Ranger Corps)',
      'Physical Selection Prerequisites'
    ],
    short: 'Jægerkorpset is the danish Ranger Corps, a special operations unit. These are the official selection prerequisites for the Danish military candidates: Level 5 fitness, 30 km / 20 kg march and water tests.',
    overview:
      'The Danish Armed Forces publicly describes three Jægerkorpset selection stages. First selection begins with Physical Test Level 5. During second selection candidates are tested against the published physical requirements and additional endurance, navigation, teamwork, pressure and water-confidence tasks. This entry records only the published physical requirements.',
    country: 'Denmark',
    organization: 'Forsvaret — Jægerkorpset',
    domain: 'military',
    testType: ['selection', 'entry'],
    status: 'current',
    collections: ['selection-entry', 'loaded-endurance', 'water-swim', 'strength-work-capacity'],
    capabilities: ['loaded-endurance', 'aerobic-endurance', 'work-capacity', 'swimming', 'water-confidence'],
    equipment: ['ruck', 'measured-course', 'stopwatch', 'pool'],
    administration: {
      selfTestable: false,
      reproducibility: 'partial-only',
      environments: ['outdoor', 'pool', 'mixed'],
      officialSetupRequired: true,
      officialResultRequiresAdministration: true,
      supervision: 'required',
      notes: [
        'The public prerequisites can be trained and partly rehearsed, but Jægerkorpset selection cannot be reproduced as a self-test.',
        'Underwater swimming must not be practiced alone because of blackout risk.'
      ]
    },
    featuredMetric: {
      label: 'Loaded benchmark',
      value: '30 km · 20 kg · ≤6 h',
      detail: 'plus Level 5 and water requirements'
    },
    scoringMode: 'pass-fail',
    nativeUnits: 'metric',
    searchTerms: ['Jægerkorpset', 'Jaegerkorpset', 'Jægersoldat', '30 km march', '20 kg', '1000m breaststroke', '25m underwater'],
    sourceStatus: 'Current official public prerequisites; not a complete reproduction of selection.',
    officialSources: [
      {
        label: 'Operatør ved Jægerkorpset',
        url: 'https://karriere.forsvaret.dk/uddannelse/vaernsfaelles/jaegersoldat/',
        authority: 'official',
        verifiedOn: '2026-10-04'
      },
      {
        label: 'Fysisk test niveau 1-5',
        url: 'https://karriere.forsvaret.dk/uddannelse/afproevning/fysisk-test-niveau-1-5/',
        authority: 'official',
        verifiedOn: '2026-10-04'
      }
    ],
    events: [
      { name: 'Physical Test Level 5', category: 'general military fitness', official: true },
      { name: '30 km march with 20 kg', category: 'loaded endurance', official: true },
      { name: '1000m breaststroke', category: 'swimming endurance', official: true },
      { name: '25m underwater swim', category: 'water confidence', official: true }
    ],
    standardGroups: [
      {
        name: 'Published physical selection requirements',
        kind: 'official-prerequisite',
        standards: [
          'Physical Test Level 5 — stop test',
          '30 km march with 20 kg: <=6 hours',
          '1000m breaststroke: <=25 minutes',
          '25m underwater swim'
        ]
      }
    ],
    components: [
      'Danish Armed Forces Physical Test Level 5',
      '30 km loaded march with 20 kg',
      '1000m breaststroke',
      '25m underwater swim',
      'Additional publicly described selection activities include navigation/marching, swimming in uniform, endurance/pressure and teamwork tasks'
    ],
    standards: [
      'Level 5 physical test is a stop test',
      '30 km / 20 kg <=6:00',
      '1000m breaststroke <=25:00',
      '25m underwater swim'
    ],
    milestones: [
      'Meet Level 5 independently before treating specialist events as the next benchmark',
      'Build long-duration loaded movement progressively toward 30 km',
      'Develop swimming endurance separately from underwater confidence work'
    ],
    practiceRoutines: [
      {
        name: 'Prerequisite preparation',
        description: 'Suggested preparation for the public physical prerequisites only.',
        steps: [
          'Develop Level 5 fitness first',
          'Build progressively longer loaded walks/marches below maximal intensity',
          'Use supervised swimming sessions for 1000m efficiency',
          'Do not practice underwater breath-hold work alone'
        ]
      }
    ],
    adaptationTips: [
      'The published events are prerequisites, not the complete Jægerkorpset selection',
      'Underwater swimming carries blackout risk and requires competent supervision and appropriate safety controls',
      'Do not convert a self-administered march into a claim of selection readiness'
    ]
  },
  {
    id: 'french-police-phm',
    slug: 'french-police-phm',
    title: 'French National Police Entry Physical Assessments',
    displayTitleLines: [
      'French National Police',
      'Entry Physical Assessments (PHM + Luc Léger)'
    ],
    short: 'French Police physical testing combining a motor-skills obstacle course with the 20m Luc Léger shuttle test.',
    overview:
      'For gardien de la paix, officer and commissioner competitions, Police nationale uses the Parcours d’Habileté Motrice (PHM) and the Test d’Endurance Cardio-Respiratoire (TECR/Luc Léger). A score below 7/20 on either physical event is eliminatory. Police-adjoint recruitment instead uses a plank and TECR, so those standards are kept separate.',
    country: 'France',
    organization: 'Police nationale',
    domain: 'law-enforcement',
    testType: ['entry', 'occupational'],
    status: 'current',
    collections: ['tactical-occupational', 'selection-entry', 'running-aerobic', 'agility-power'],
    capabilities: ['agility', 'coordination', 'obstacle-movement', 'work-capacity', 'aerobic-endurance'],
    equipment: ['obstacle-course', 'audio-shuttle-test', 'measured-course', 'stopwatch'],
    administration: {
      selfTestable: true,
      reproducibility: 'reproducible-with-equipment',
      environments: ['indoor', 'outdoor', 'mixed'],
      officialSetupRequired: true,
      officialResultRequiresAdministration: true,
      supervision: 'recommended',
      notes: ["PHM stands for 'Parcours d’Habileté Motrice'. A comparable PHM requires the official course and scoring method; an improvised obstacle course is only practice."]
    },
    featuredMetric: {
      label: 'Competition rule',
      value: 'PHM + Luc Léger',
      detail: 'at least 7/20 on each for the referenced competitions'
    },
    scoringMode: 'mixed',
    nativeUnits: 'metric',
    searchTerms: ['Police nationale', 'PHM', 'Parcours d’Habileté Motrice', 'TECR', 'Luc Léger', '20m shuttle', 'police adjoint'],
    sourceStatus: 'Current official Police nationale competition fitness structure.',
    officialSources: [
      {
        label: 'Les épreuves sportives des concours de la police nationale',
        url: 'https://www.police-nationale.interieur.gouv.fr/actualite/epreuves-sportives-des-concours-de-police-nationale',
        authority: 'official',
        verifiedOn: '2026-10-04'
      }
    ],
    events: [
      { name: 'Parcours d’Habileté Motrice (PHM)', category: 'motor skills/agility/work capacity', official: true },
      { name: 'TECR / Luc Léger 20m shuttle', category: 'aerobic endurance', official: true }
    ],
    standardGroups: [
      {
        name: 'Gardien/officer/commissioner physical competition rule',
        kind: 'official-pass-standard',
        standards: [
          'PHM and TECR/Luc Léger are both assessed',
          'A mark below 7/20 on either physical event is eliminatory',
          'The PHM should be reproduced using the official course description rather than an improvised obstacle circuit'
        ]
      },
      {
        name: 'Police-adjoint minimums — separate recruitment route',
        kind: 'official-pass-standard',
        standards: [
          'Plank: women 1:15; men 1:45',
          'TECR/Luc Léger minimum: women palier 4:15; men palier 6:30'
        ]
      }
    ],
    components: [
      'PHM motor-skills obstacle course',
      '20m TECR / Luc Léger progressive shuttle run',
      'Police-adjoint route uses a plank instead of PHM'
    ],
    standards: [
      'Gardien/officer/commissioner: score must be at least 7/20 on both PHM and TECR',
      'Police-adjoint route: plank 1:15 women / 1:45 men; TECR minimum palier 4:15 women / 6:30 men',
      'Do not merge police-adjoint standards with the PHM competition route'
    ],
    milestones: [
      'Learn the official PHM movement sequence before timing it',
      'Establish a Luc Léger baseline',
      'Practice course skill and shuttle endurance separately before combined assessment'
    ],
    practiceRoutines: [
      {
        name: 'PHM + shuttle preparation',
        description: 'Suggested preparation without replacing the official PHM layout or scoring tables.',
        steps: [
          'Practice balance, changes of direction, crawling and obstacle transitions with controlled technique',
          'Reproduce the official PHM course when performing a benchmark',
          'Use progressive 20m shuttle sessions before maximal Luc Léger tests',
          'Retest both qualities rather than optimizing only the shuttle run'
        ]
      }
    ],
    adaptationTips: [
      'PHM scoring depends on the official course and scoring system; an improvised obstacle course is not equivalent',
      'The 7/20 rule applies to the relevant Police nationale competitions, not every French police recruitment route',
      'Keep Police-adjoint plank standards separate from PHM-based competitions'
    ]
  }
];
