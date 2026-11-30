// Quiz structure for PSY 395, taken from the syllabus tentative schedule.
// Lectures are grouped under a quiz via each lecture's `quiz` field in src/chapters/.
//
// `ready: true`  → the quiz has lecture content built and appears as a live section.
// `ready: false` → shown greyed-out in the sidebar as a placeholder for future content.
//
// Six quizzes are given; the highest five count. Each quiz is worth 10 points.
// Quizzes + final exam = 36% of the course grade.

export const quizzes = [
  {
    id: 1,
    label: 'Quiz 1',
    date: 'Fri, Sep 4',
    ready: true,
    topics: 'Adult Development · Personality · Ageism & Media',
    focus: [
      'Definitions and perspectives on aging',
      'Ways of measuring age',
      'Major contributors to theories of adult development and personality',
      'Ageism and its different forms'
    ]
  },
  {
    id: 2,
    label: 'Quiz 2',
    date: 'Mon, Sep 21',
    ready: true,
    topics: 'Laws, Policies & Efforts — Nation · State · Global',
    focus: [
      'Why older adults are becoming unhoused',
      'Difference between public and professional guardians',
      'CS/HB 1121 — what it did and why it is significant',
      'Social Security & the impending problem',
      'Medicare'
    ],
    note: 'The syllabus also lists Cognition Changes for this date, but that lecture is taught on quiz day and was not in the outline or materials, so it is not included here.'
  },
  {
    id: 3,
    label: 'Quiz 3',
    date: 'Wed, Sep 30',
    ready: true,
    topics: 'Cognitive Changes · Dementia · Creativity & Imagination',
    focus: [
      'Normal cognitive aging: what declines vs. what holds',
      'Processing speed and the two hypotheses',
      'Dementia vs. Alzheimer’s: proteins, symptoms, tests, medications',
      'Parkinson’s disease and frontotemporal dementia',
      'Dementia risk and protective factors',
      'Creativity in later life and how it is measured'
    ],
    note: 'No outline was given for this quiz, so these focus areas are inferred from the three lectures. Her note on the Creative Proactivity slide reads “Stopped here 9/28/26” — the last creativity slides may have been covered on quiz day.'
  },
  {
    id: 4,
    label: 'Quiz 4',
    date: 'Mon, Oct 19',
    ready: true,
    topics: 'Self-Expression & Wisdom · Friendships & Relationships',
    focus: [
      'Self-expression and identity through change',
      'Wisdom: definitions, theorists, and why age ≠ wisdom',
      'Friendship, the confidant effect, and health outcomes',
      'Friendship norms, weak ties, and grandparenting',
      'Marriage, LAT, gray divorce, and legal protections',
      'Intimacy and sexual health in older adulthood'
    ],
    note: 'No outline was given. The syllabus also lists Mental Health in Older Adulthood for this date, but that lecture is taught on quiz day and no materials were provided, so it is not included. Creativity Day 2 (taught 9/30, after the “Stopped here” note) is included here as Lecture 9; Creativity Day 1 remains under Quiz 3.'
  },
  {
    id: 5,
    label: 'Quiz 5',
    date: 'Mon, Oct 26',
    ready: true,
    topics: 'Mental Health in Older Adulthood',
    focus: [
      'The positivity effect and the U-curve of well-being',
      'Geropsychology vs. gerontology vs. geriatrics',
      'Prevalence of mental disorders in older adults, and why depression is under-detected',
      'Anxiety, OCD and hoarding in later life',
      'Bereavement, the widowhood effect, and grief vs. depression',
      'Elder mistreatment, its five types, and elder fraud'
    ],
    note: 'No outline was given for this quiz. The syllabus lists Mental Health for Oct 19, but it was taught after Quiz 4, so it is grouped here.'
  },
  {
    id: 6,
    label: 'Quiz 6',
    date: 'Fri, Oct 30',
    ready: true,
    topics: 'Longevity, Health & Physical Functioning',
    focus: [
      'Aging terminology: why “anti-aging” and “elderly” are rejected',
      'Body composition, weight and height changes across adulthood',
      'Menopause, andropause and hormone replacement therapy',
      'Sleep architecture and the 7–9 hour recommendation',
      'Vision: cataracts, glaucoma and age-related macular degeneration',
      'Hearing: presbycusis, tinnitus, and the link to cognition'
    ],
    note: 'No outline was given for this quiz. Focus areas are inferred from the lecture’s own emphasis.'
  },
  {
    id: 'final',
    label: 'Final Exam',
    date: 'Thu, Dec 10 · 11 AM',
    ready: true,
    topics: 'Cumulative and comprehensive · 100 points',
    focus: [
      'Her review sheet, item by item — see the Final Review page',
      'Both guest lectures: Hospice 101 and “Old Is Not a Diagnosis”',
      'Foundations: gerontology/geropsychology, the three ages, influence types, aging types, SST',
      'Ageism: WEF types, the Ageless Test, multiple jeopardy',
      'Social relationships, weak ties, gray divorce and LAT',
      'Creativity, wisdom, fluid vs. crystallized, the Stroop task',
      'Dementia, Alzheimer’s and Parkinson’s — symptoms and biology',
      'Social Security, Medicare vs. Medicaid, hospice vs. palliative care, elder scams'
    ],
    note: 'Format from her review sheet: 30 multiple choice and 4 short answer essays. “Everything in power points, she also uploaded the guest lectures.”'
  }
];

export const courseInfo = {
  code: 'PSY 395 / 395L',
  name: 'Psychology of Aging with Lab',
  instructor: 'Dr. Lindsey Held',
  term: 'Fall 2026',
  quizFormat:
    'Multiple choice and short answer or essay. Questions evaluate the ability to APPLY the material learned, not just recall it.',
  finalFormat:
    '30 multiple choice and 4 short answer essays, 100 points. Cumulative — everything in the PowerPoints, plus both uploaded guest lectures. Be able to apply concepts in essay format: integrate course material, apply ideas as needed, and explain fully.'
};
