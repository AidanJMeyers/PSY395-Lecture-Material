// Final exam practice — built to her stated format: 30 multiple choice + 4 short answer essays.
// Coverage follows the "Aging Final Review" sheet item by item, weighted the way her sheet is
// weighted (foundations, ageism and policy carry the most lines).

const T1 = '1 · Foundations & definitions';
const T2 = '2 · Ageism';
const T3 = '3 · Personality across the lifespan';
const T4 = '4 · Guest lectures';
const T5 = '5 · Social relationships';
const T6 = '6 · Creativity & wisdom';
const T7 = '7 · Cognition';
const T8 = '8 · Dementia, Alzheimer’s & Parkinson’s';
const T9 = '9 · Policy, benefits & end of life';
const T10 = '10 · Essay questions';

export const examFinalConfig = { timed: false, timeLimitMin: 75, passThreshold: 80 };

export const examFinal = [
  // ══════════════ 1 · Foundations & definitions (5) ══════════════
  { quiz: 'final', topic: T1, chapter: 'L1 · L11', type: 'mcq', difficulty: 'E',
    q: 'A clinical psychologist who treats anxiety, grief and chronic-illness adjustment in adults over 65 works in which field?',
    choices: ['Gerontology', 'Geriatrics', 'Geropsychology', 'Epidemiology'],
    correct: 2,
    explanation: 'Geropsychology = psychology services to older adults, families and social service/residential organizations. Gerontology is the multidisciplinary STUDY of aging; geriatrics is the branch of MEDICINE.' },
  { quiz: 'final', topic: T1, chapter: 'L1', type: 'mcq', difficulty: 'M',
    q: 'A 72-year-old has the cardiovascular profile of someone 20 years younger, scores at the mean for her age on reaction time, and still works full-time while raising a grandchild. Which statement uses the course’s terminology correctly?',
    choices: [
      'Her chronological age is lower than her biological age',
      'She is functionally younger biologically, average psychologically, and younger socially than her chronological age',
      'She demonstrates tertiary aging',
      'Her social age cannot be assessed because she is retired'],
    correct: 1,
    explanation: 'Functional age has three components — biological (body), psychological (mind, e.g. reaction time) and social (roles and expectations). Chronological age is objective but a poor predictor of functioning.' },
  { quiz: 'final', topic: T1, chapter: 'L1', type: 'mcq', difficulty: 'M',
    q: 'A cohort of students all have their college years disrupted by a pandemic. This is an example of:',
    choices: ['A normative age-graded influence', 'A normative history-graded influence', 'A nonnormative influence', 'Tertiary aging'],
    correct: 1,
    explanation: 'History-graded influences are events common in the culture at a particular TIME, and they define a cohort. Age-graded = happens to most people at the same AGE (puberty). Nonnormative = random/rare, affecting one person (car accident).' },
  { quiz: 'final', topic: T1, chapter: 'L1', type: 'mcq', difficulty: 'H',
    q: 'A 68-year-old develops type 2 diabetes. Her hair has also gone gray, and in her final two weeks of life she loses the ability to walk. Match these three, in order, to the course’s aging categories.',
    choices: [
      'Primary, secondary, tertiary',
      'Secondary, primary, tertiary',
      'Secondary, tertiary, primary',
      'Tertiary, primary, secondary'],
    correct: 1,
    explanation: 'Diabetes = SECONDARY (disease-related). Graying = PRIMARY (normal/expected change over time). Loss of ambulation just before death = TERTIARY (rapid loss right before death). The fourth category, optimal aging, is becoming BETTER with age in certain functions.' },
  { quiz: 'final', topic: T1, chapter: 'L1 · L10 · L14', type: 'mcq', difficulty: 'M',
    q: 'According to socioemotional selectivity theory, the reason older adults prioritize emotionally meaningful relationships is:',
    choices: [
      'Chronological age itself',
      'Declining cognitive capacity limits how many relationships they can track',
      'They perceive their time as limited',
      'Retirement removes access to acquaintances'],
    correct: 2,
    explanation: 'Carstensen’s theory hinges on PERCEIVED time remaining, not age — which is why a young person with a terminal illness shows the same shift. It explains the positivity effect, declining network quantity with persisting quality, and rising emotional well-being.' },

  // ══════════════ 2 · Ageism (4) ══════════════
  { quiz: 'final', topic: T2, chapter: 'L3', type: 'mcq', difficulty: 'E',
    q: 'A hiring committee quietly screens out applicants over 55 without any written policy saying to. In the World Economic Forum framework this is BEST described as:',
    choices: ['Personal and intentional', 'Institutional and unintentional', 'Institutional and intentional', 'Personal and unintentional'],
    correct: 2,
    explanation: 'Institutional = discrimination through organizational policies and practices; intentional = deliberate. The four WEF types form a 2×2: personal vs. institutional (WHERE it lives) × intentional vs. unintentional (WHETHER it was meant).' },
  { quiz: 'final', topic: T2, chapter: 'L3', type: 'mcq', difficulty: 'M',
    q: 'A nurse says, "Let me do that for you, sweetie — you shouldn’t have to worry about anything at your age." This is an example of:',
    choices: ['Multiple jeopardy', 'Compassionate ageism', 'The inoculation hypothesis', 'Age-as-a-leveler'],
    correct: 1,
    explanation: 'Compassionate ageism treats older adults as needing protection ("our poor elderly"). Benevolent ageism is the closely related positive stereotyping (wise, all-knowing). Both are still ageism because both substitute a group assumption for the individual.' },
  { quiz: 'final', topic: T2, chapter: 'L3', type: 'mcq', difficulty: 'M',
    q: 'In the Geena Davis Institute study using The Ageless Test, what proportion of the 30 top-grossing 2019 films passed?',
    choices: ['About half', 'About one in four', 'About three in four', 'None'],
    correct: 1,
    explanation: 'Only 1 in 4 (25%) passed. A film passes if it has a non-stereotypical female character age 50+ who is essential to the plot and presented in human ways. 0% of females 50+ had leading roles, and women 50+ were 4× more likely than men 50+ to be shown as "senile."' },
  { quiz: 'final', topic: T2, chapter: 'L3', type: 'mcq', difficulty: 'H',
    q: 'Three researchers disagree about an older Black woman’s experience of discrimination. Researcher A says her disadvantages compound through the interaction of her identities. Researcher B says a lifetime of discrimination has taught her to cope so ageism affects her less. Researcher C says inequality flattens in later life because everyone ages. A, B and C are describing, respectively:',
    choices: [
      'Age-as-a-leveler, multiple jeopardy, inoculation',
      'Multiple jeopardy, inoculation, age-as-a-leveler',
      'Inoculation, age-as-a-leveler, multiple jeopardy',
      'Multiple jeopardy, age-as-a-leveler, inoculation'],
    correct: 1,
    explanation: 'Multiple jeopardy (King) = compounded disadvantage from the INTERACTION of identities. Inoculation = the INDIVIDUAL has developed coping mechanisms. Age-as-a-leveler = the ENVIRONMENT equalizes because aging is a shared process.' },

  // ══════════════ 3 · Personality (3) ══════════════
  { quiz: 'final', topic: T3, chapter: 'L2', type: 'mcq', difficulty: 'M',
    q: 'Which pair of Big Five traits INCREASES across adulthood?',
    choices: ['Openness and extraversion', 'Conscientiousness and agreeableness', 'Neuroticism and openness', 'Extraversion and agreeableness'],
    correct: 1,
    explanation: 'Up: conscientiousness and agreeableness. Down: openness and neuroticism. Roughly stable: extraversion. Note that conscientiousness has a three-part trajectory — increases into midlife, plateaus, then may decline slightly in later life.' },
  { quiz: 'final', topic: T3, chapter: 'L2', type: 'mcq', difficulty: 'M',
    q: 'A theorist argues that studying dispositional traits alone misses the fact that people construct a story based on where they have been, where they are going and who they want to become, organized around agency and communion. This is:',
    choices: ['Erik Erikson', 'Carl Jung', 'Dan McAdams', 'Elliott Jaques'],
    correct: 2,
    explanation: 'McAdams’ life-story model. Agency = autonomy and power of self ("I"); communion = love and belongingness ("we"). What matters most is the changing personal identity reflected in the emotions conveyed.' },
  { quiz: 'final', topic: T3, chapter: 'L2', type: 'mcq', difficulty: 'H',
    q: 'Which statement about Jung’s contribution is accurate?',
    choices: [
      'He coined the term "midlife crisis" and described eight psychosocial stages',
      'He was the first theorist to discuss personality development during adulthood, and described individuation as a shift from Ego to true Self',
      'He argued personality is set in plaster by age 30',
      'He described generativity vs. stagnation as the central midlife conflict'],
    correct: 1,
    explanation: 'Jung was the first to treat adulthood as a period of development; he invented the NOTION of the midlife crisis (his term: "midlife transition") while Elliott Jaques coined the phrase. Individuation = shifting from Ego to true Self; the anima/animus are the opposite-gender archetypes. Generativity vs. stagnation is Erikson.' },

  // ══════════════ 4 · Guest lectures (3) ══════════════
  { quiz: 'final', topic: T4, chapter: 'L14 (guest)', type: 'mcq', difficulty: 'E',
    q: 'Which group has the highest suicide rate of any age group in the United States?',
    choices: ['Women 75 and older', 'Men 75 and older', 'Men aged 18–24', 'Adults aged 45–54'],
    correct: 1,
    explanation: 'Men 75+ (CDC/NCHS 2021–22). Contributing factors: perceived burdensomeness, depression dismissed as "just getting old," more lethal and more planned attempts, and living alone reducing the chance of rescue.' },
  { quiz: 'final', topic: T4, chapter: 'L14 (guest)', type: 'mcq', difficulty: 'E',
    q: 'In Levy, Slade, Kunkel and Kasl (2002), adults with more positive self-perceptions of aging lived how much longer?',
    choices: ['1.5 years longer', '3 years longer', '7.5 years longer', '12 years longer'],
    correct: 2,
    explanation: '7.5 years — 660 adults followed for 23 years, and the gap held after accounting for age, sex, socioeconomic status, loneliness and health. This is the course’s keystone finding: it turns ageism from a social harm into a health exposure.' },
  { quiz: 'final', topic: T4, chapter: 'L14 (guest)', type: 'mcq', difficulty: 'M',
    q: 'An 80-year-old client says, "I’d be better off out of the way — I’m just a drain on my kids." This belief is best labeled:',
    choices: ['Ego integrity vs. despair', 'Perceived burdensomeness', 'Compassionate ageism', 'Anticipatory grief'],
    correct: 1,
    explanation: 'Perceived burdensomeness is a key risk factor for suicidal thinking in older adults (Van Orden et al., 2010; Cukrowicz et al., 2011). The clinical counter-move in the lecture was to let the older adult contribute — "So, they take care of us. We let them." — which also connects to Erikson’s generativity and to purpose in life predicting longer life (Hill & Turiano, 2014).' },

  // ══════════════ 5 · Social relationships (3) ══════════════
  { quiz: 'final', topic: T5, chapter: 'L10', type: 'mcq', difficulty: 'E',
    q: 'Holt-Lunstad et al. (2010), with 308,849 participants, found that having no friends or poor-quality friendships was associated with:',
    choices: ['A 20% higher risk of premature death', 'Twice the risk of premature death', 'No change in mortality once health was controlled', 'Lower life satisfaction only'],
    correct: 1,
    explanation: '2× premature death risk. The physiological mechanisms on the slides: lower blood pressure when talking to a friend (Holt-Lunstad et al., 2007) and less heart rate reactivity with a friend during a difficult task (Kamarck et al., 1990).' },
  { quiz: 'final', topic: T5, chapter: 'L10', type: 'mcq', difficulty: 'M',
    q: 'The barista you chat with each morning and the neighbor you wave to are best described as:',
    choices: ['Confidants', 'Weak ties / consequential strangers', 'Fictive kin', 'LAT partners'],
    correct: 1,
    explanation: 'Peripheral or "weak" ties are amicable and cordial — low intimacy. Sandstrom & Dunn (2014) found people with more weak-tie interactions are happier. Weak ties can also progress to close friendship, or be the new status of a once-close friendship.' },
  { quiz: 'final', topic: T5, chapter: 'L10', type: 'mcq', difficulty: 'M',
    q: 'Two committed partners in their 70s deliberately keep separate residences. This arrangement is called ___, and the slide noted it ___.',
    choices: [
      'Gray divorce; increases divorce proneness',
      'Living Apart Together; can produce mental health benefits',
      'Fictive kin; has no legal recognition',
      'Cohabitation; is the fastest-growing arrangement among older adults'],
    correct: 1,
    explanation: 'LAT — Living Apart Together — describes 3.89 million married Americans. Couples who meet later in life and decide against living together can experience mental health benefits. Reasons include protecting independence, preserving an estate, pension/Social Security consequences, and avoiding becoming a full-time caregiver.' },

  // ══════════════ 6 · Creativity & wisdom (3) ══════════════
  { quiz: 'final', topic: T6, chapter: 'L8', type: 'mcq', difficulty: 'M',
    q: 'Why does the lecture argue that declining Alternate Uses Task scores do NOT prove creativity declines with age?',
    choices: [
      'The task has never been validated',
      'The task relies on fluid intelligence and processing speed, which decline, so it penalizes older adults',
      'Older adults refuse to complete the task',
      'Creativity cannot be measured at all'],
    correct: 1,
    explanation: 'Divergent-thinking performance wanes, but her annotation is that fluid intelligence and processing speed are "over-relied on in our measures/tasks → penalizing older adults." Creativity itself remains stable because it ALSO draws on crystallized intelligence, wisdom, expertise and life experience.' },
  { quiz: 'final', topic: T6, chapter: 'L8', type: 'mcq', difficulty: 'M',
    q: 'An 82-year-old with arthritis redesigns her kitchen tools so she can keep cooking independently. Which type of creativity in older adulthood is this?',
    choices: ['Eminent creativity', 'Everyday creativity', 'Creative proactivity', 'Creative potential and processes'],
    correct: 2,
    explanation: 'Creative proactivity = finding new ways to navigate aging-related issues and handle new changes that come with aging. Eminent = major contributions to society; everyday = hobbies, crafts, storytelling, gardening; creative potential/processes = flexibility in thinking.' },
  { quiz: 'final', topic: T6, chapter: 'L9', type: 'mcq', difficulty: 'H',
    q: 'Two 85-year-olds have lived through similar hardships, but only one is described as wise. According to Baltes and Staudinger (2000), the difference is:',
    choices: [
      'The wiser one had more years of formal education',
      'The wiser one integrated her experiences and used them reflectively',
      'The wiser one has higher crystallized intelligence',
      'Wisdom is random and cannot be explained'],
    correct: 1,
    explanation: '"Age gives us opportunities for experience. It does not automatically give us wisdom." Experience is the raw material; REFLECTION is the process that converts it into wisdom — which is also how a younger adult can be wise.' },

  // ══════════════ 7 · Cognition (2) ══════════════
  { quiz: 'final', topic: T7, chapter: 'L6', type: 'mcq', difficulty: 'M',
    q: 'Jasmine has cooked for decades and no longer needs cookbooks. Susan solves murder-mystery dinners before anyone else. These illustrate, respectively:',
    choices: [
      'Fluid and crystallized intelligence',
      'Crystallized and fluid intelligence',
      'Semantic and procedural memory',
      'Optimal and primary aging'],
    correct: 1,
    explanation: 'Crystallized = recalling facts and information from a stored knowledge base and applying it (Jasmine) — stable or improves. Fluid = solving newly encountered problems with logic and reason (Susan) — declines. The rule: what you DO declines; what you KNOW holds.' },
  { quiz: 'final', topic: T7, chapter: 'L6', type: 'mcq', difficulty: 'E',
    q: 'The Stroop test measures processing speed alongside which two abilities?',
    choices: [
      'Episodic memory and vocabulary',
      'Cognitive inhibition and selective attention',
      'Visuospatial skill and procedural memory',
      'Crystallized intelligence and relativism'],
    correct: 1,
    explanation: 'Her slide line verbatim. Naming the ink color of a mismatched color word requires INHIBITING the automatic reading response, so the task indexes executive functioning. Older adults typically show a larger interference effect — the age complexity hypothesis in action.' },

  // ══════════════ 8 · Dementia, Alzheimer’s & Parkinson’s (3) ══════════════
  { quiz: 'final', topic: T8, chapter: 'L7', type: 'mcq', difficulty: 'M',
    q: 'Which statement correctly pairs an Alzheimer’s hallmark with its location?',
    choices: [
      'Beta-amyloid tangles inside neurons; tau plaques outside',
      'Beta-amyloid plaques outside neurons; twisted strands of tau inside',
      'Alpha-synuclein plaques outside neurons; amyloid tangles inside',
      'Dopamine plaques outside neurons; acetylcholine tangles inside'],
    correct: 1,
    explanation: 'Mnemonic: plAques = Amyloid, OUTSIDE. Tangles = Tau, INSIDE. Molecular changes can appear as early as two decades before symptoms. Treatments target acetylcholine (donepezil, rivastigmine, galantamine) and glutamate (memantine).' },
  { quiz: 'final', topic: T8, chapter: 'L7', type: 'mcq', difficulty: 'M',
    q: 'By the time Parkinson’s motor symptoms appear, what proportion of dopamine-producing cells has typically been lost?',
    choices: ['About 10–20%', 'About 30–40%', '60–80% or more', 'Fewer than 5%'],
    correct: 2,
    explanation: '60–80%+ — which is why diagnosis is late. Parkinson’s is a disorder of the NERVOUS SYSTEM that affects MOVEMENT; damage to norepinephrine-producing cells also explains the fatigue and blood pressure changes. Cardinal motor signs: TRAP — Tremor at rest, Rigidity, Akinesia/bradykinesia, Postural instability.' },
  { quiz: 'final', topic: T8, chapter: 'L7', type: 'mcq', difficulty: 'H',
    q: 'A 61-year-old is brought in for sudden personality change, socially inappropriate behavior and word-finding trouble, with relatively preserved memory. He was initially treated for a psychiatric condition. The most likely diagnosis is:',
    choices: ['Alzheimer’s disease', 'Parkinson’s disease', 'Frontotemporal dementia', 'Normal primary aging'],
    correct: 2,
    explanation: 'FTD affects the frontal and temporal lobes — behavior, personality and language change while memory loss is LESS prominent, and it is frequently misdiagnosed as a psychiatric condition. Three diseases, three signatures: Alzheimer’s = memory first; Parkinson’s = movement first; FTD = behavior first.' },

  // ══════════════ 9 · Policy, benefits & end of life (4) ══════════════
  { quiz: 'final', topic: T9, chapter: 'L4', type: 'mcq', difficulty: 'M',
    q: 'Why is Social Security facing a shortfall?',
    choices: [
      'The federal government stopped collecting the payroll tax',
      'It is funded pay-as-you-go by current workers, and the ratio of workers to beneficiaries has fallen sharply',
      'Benefits are no longer adjusted for inflation',
      'It was never intended to pay retirement benefits'],
    correct: 1,
    explanation: 'It is funded by current workers not yet eligible for retirement (6.2% employee + 6.2% employer). Workers per beneficiary fell from ~16 in 1950 to under 3 today. Drivers: boomers retiring, longer life expectancy, falling birth rates. Her four reform options: raise the payroll tax, raise/eliminate the wage cap, increase the full retirement age, reduce future benefits.' },
  { quiz: 'final', topic: T9, chapter: 'L4', type: 'mcq', difficulty: 'H',
    q: 'A 62-year-old in poor health with no savings and no ability to keep working asks whether to claim Social Security now or wait until 70. The best course-grounded answer is:',
    choices: [
      'Always wait until 70 — the benefit is permanently 124% of full',
      'Claim now; the permanent reduction matters less than immediate income and a shorter expected lifespan',
      'Claim at 67 to avoid the earnings test',
      'It makes no difference; lifetime totals are identical'],
    correct: 1,
    explanation: 'Delaying only wins if you live long enough — 67 beats 62 around age 79, and 70 beats 67 around age 82½. With poor health and no income, claiming at 62 (~70% of full) is defensible. Note the equity point: life expectancy differs by income and occupation, so "just wait until 70" is not neutral advice.' },
  { quiz: 'final', topic: T9, chapter: 'L4', type: 'mcq', difficulty: 'M',
    q: 'Which statement about Medicare and Medicaid is correct?',
    choices: [
      'Medicare is based on low income; Medicaid on age',
      'Medicare Part A is hospital insurance, Part B is medical insurance, and the two together are called Original Medicare',
      'Medicare is the main payer for long-term nursing home care',
      'Medicare Advantage replaces Part A only'],
    correct: 1,
    explanation: 'A = Admitted (hospital), B = Basic doctor visits, C = Combo (A + B + extras such as drugs, vision, hearing, dental), D = Drugs. Medicare is based on AGE (65+) or disability; Medicaid on LOW INCOME and assets — and Medicaid, not Medicare, is the main payer for long-term nursing home care.' },
  { quiz: 'final', topic: T9, chapter: 'L13 (guest)', type: 'mcq', difficulty: 'M',
    q: 'A patient with metastatic cancer is still receiving chemotherapy with curative intent but needs aggressive symptom management. What is she eligible for?',
    choices: [
      'Hospice, because her illness is life-limiting',
      'Palliative care, but not hospice, because she is still pursuing curative treatment',
      'Neither, until a physician certifies six months or less',
      'Hospice, because hospice and palliative care are the same thing'],
    correct: 1,
    explanation: 'Palliative care is given ALONGSIDE active/curative treatment at any stage. Hospice is a specialized TYPE of palliative care requiring a prognosis of six months or less, certified by two physicians, with aggressive curative treatment stopped. All hospice is palliative; not all palliative care is hospice.' },

  // ══════════════ 10 · Essay questions (4) ══════════════
  { quiz: 'final', topic: T10, chapter: 'L14 · L11 · L3', type: 'saq', difficulty: 'H',
    q: 'ESSAY 1. Explain why having a positive perception of aging matters. Integrate research evidence, explain how it could work, and connect it to ageism.',
    sampleAnswer:
      'Positive self-perceptions of aging are associated with greater longevity, and the evidence for this is unusually strong. Levy, Slade, Kunkel and Kasl (2002) followed 660 adults for 23 years and found that those with more positive views of aging lived 7.5 years longer than those with more negative views. Critically, that gap held after accounting for age, sex, socioeconomic status, loneliness and baseline health, so it is not simply that healthier or better-off people feel better about aging.\n\nThere are several plausible mechanisms. Behaviorally, people who expect a good old age invest in it — they exercise, eat better, adhere to treatment and seek preventive care — while people who believe decline is inevitable see little point. Psychologically, positive expectations support will to live and resilience after illness. Physiologically, negative age stereotypes have been linked to greater cardiovascular stress responses. The umbrella explanation is stereotype embodiment: age stereotypes absorbed across a lifetime become self-relevant once a person is old, and then operate unconsciously on behavior and physiology.\n\nThis is what makes ageism a health exposure rather than only a social harm. Chang et al. (2020) reviewed 422 studies covering more than seven million people in 45 countries and found that 95.5% showed ageism adversely affecting older adults’ health, across 11 health domains — including within the therapy room itself. Ageism supplies exactly the negative self-perceptions that predict shorter life: media that shows women 50+ as frail and senile (the Ageless Test findings), institutional practices that exclude older workers, and even compassionate or benevolent ageism, which signals that older adults cannot manage their own lives.\n\nThe practical implication is that interventions aimed at perception are not cosmetic. The ASA language guidance, AARP’s Disrupt Aging imagery and the rejection of "anti-aging" framing all target the self-perceptions tied to 7.5 years of life. For a clinician, the same logic means treating an older adult’s depression as treatable rather than as "just getting old" — the dismissal itself is ageism, and it is part of why men 75 and older have the highest suicide rate of any age group in the United States.',
    keyPoints: [
      'States the claim: positive self-perceptions of aging → greater longevity',
      'Levy et al. (2002): 7.5 years longer life',
      'Study detail: 660 adults, 23 years, held after controls (age, sex, SES, loneliness, health)',
      'At least one mechanism (behavioral, psychological, physiological, or stereotype embodiment)',
      'Connects to ageism as a health exposure',
      'Chang et al. (2020): 95.5% of 422 studies',
      'Applies it — intervention, clinical practice, or media/language'],
    explanation: 'Her sheet lists "What is the importance of having a positive perception of aging?" as its own line under the guest lectures, and the number is the single most memorizable statistic in the course. Name the researcher and the number.' },

  { quiz: 'final', topic: T10, chapter: 'L10 · L1 · L7 · L11', type: 'saq', difficulty: 'H',
    q: 'ESSAY 2. Why are community and social relationships important in older adulthood? Use theory and research, and explain what weak ties add.',
    sampleAnswer:
      'Socioemotional selectivity theory provides the framework. Carstensen argued that because older adults perceive their remaining time as limited, they prioritize emotionally meaningful experiences and relationships. The consequence is that the QUANTITY of a social network declines while its QUALITY persists — the ties that remain have been actively selected for emotional reward rather than lost by accident. Because the driver is perceived time rather than chronological age, the same pattern appears in younger people facing a terminal illness.\n\nThe health evidence is substantial. Holt-Lunstad et al. (2010), pooling 308,849 participants, found that having no friends or poor-quality friendships was associated with twice the risk of premature death. More specific benefits attach to having a confidant: greater life satisfaction (Powdthavee, 2008), better mental health (E. D. Hall et al., 2020) and preservation of episodic memory (Sharifian et al., 2020). Physiological mechanisms have been measured directly — lower blood pressure while talking to a friend (Holt-Lunstad et al., 2007) and reduced heart rate reactivity when a friend is present during a difficult task (Kamarck et al., 1990).\n\nNotably these benefits attach to FRIENDSHIP specifically rather than family. Friendships are chosen and voluntary, whereas family ties are obligatory and carry conflict, caregiving burden and the fear of being a burden. Friends are also usually age peers, so they share the same history-graded experiences.\n\nWeak ties — peripheral ties or "consequential strangers" — are the amicable, low-intimacy connections: neighbors, coworkers, friends of friends, people at the gym. Sandstrom and Dunn (2014) found that people with more weak-tie interactions are happier, and these ties contribute to social and emotional well-being. They are low-cost and low-risk, they supply novelty and information that close ties cannot, and they are the pipeline through which new close friendships form — which matters enormously in later life, because the institutions that used to generate friendships automatically, school and work, are gone and nothing replaces them. There is a real tension worth naming: socioemotional selectivity theory predicts pruning of peripheral contacts, yet this literature shows those contacts still carry well-being value.\n\nFinally, the stakes extend beyond happiness. Social isolation and loneliness are dementia risk factors, while "remaining socially and cognitively active" is protective; isolation is also a risk factor for mental disorders in later life. Community is therefore not a quality-of-life extra — it is a modifiable determinant of cognitive and physical health.',
    keyPoints: [
      'Socioemotional selectivity theory: perceived limited time → prioritize meaningful ties; quantity declines, quality persists',
      'Holt-Lunstad et al. (2010): 2× premature death risk, 308,849 participants',
      'At least one confidant benefit with citation (Powdthavee / E. D. Hall / Sharifian)',
      'A physiological mechanism (blood pressure or heart rate reactivity)',
      'Explains why friendship specifically — chosen vs. obligatory',
      'Defines weak ties and cites Sandstrom & Dunn (2014)',
      'Connects to dementia risk/protective factors or mental health'],
    explanation: 'Her sheet has two separate lines here — "why community and social relationships are important for this age" and "what are weak ties, how are they defined, how do they impact us" — so a full answer has to handle both.' },

  { quiz: 'final', topic: T10, chapter: 'L13 (guest)', type: 'saq', difficulty: 'H',
    q: 'ESSAY 3. Compare hospice and palliative care. What is hospice’s main goal, and what does the research say makes a "good death"?',
    sampleAnswer:
      'Palliative care is a comprehensive approach to improving quality of life for people living with a serious or potentially life-limiting illness. It can begin at any stage of the illness and is delivered ALONGSIDE active, curative treatment. Hospice care is a specialized TYPE of palliative care, for incurable illness or multiple illnesses with a life expectancy of six months or less, where the patient is no longer seeking aggressive curative treatment and the goals of care have been established as comfort. The relationship is therefore one of subset, not alternative: all hospice is palliative care, but not all palliative care is hospice. Both address understanding the illness, comfort and well-being, pain and symptom management, decisions about care, and emotional and spiritual support.\n\nHospice’s main goal is comfort and quality of life rather than cure — "Don’t count the days. Make the days count." It is holistic, addressing the physical, emotional, spiritual and social needs of the patient AND their support system, and it is not a place: hospice goes wherever the patient already is, whether a private home, a nursing facility or a hospital. Eligibility under Medicare requires two physicians to certify a prognosis of six months or less, eligibility for Medicare Part A, a signed Hospice Election Statement and enrollment in a Medicare-approved program. Curative treatment and room and board are not covered. The interdisciplinary team continues bereavement support for the family for at least 13 months after the death. One finding that corrects the common myth is that people enrolled in hospice tend to live LONGER than predicted, so hospice is not "giving up."\n\nThe Institute of Medicine (1997) defined a good death as one "free from avoidable distress and suffering for patient, family, and caregivers, in general accord with the patient’s and family’s wishes, and reasonably consistent with clinical, cultural, and ethical standards." A review of the empirical literature identified eleven core themes, and the three most frequently reported were preferences for the dying process (94%), pain-free status (81%) and emotional well-being (64%).\n\nThe most useful interpretation is that the top theme is autonomy and control over the dying process, not the absence of pain. That ranking is the argument for advance directives, a designated health care proxy and early goals-of-care conversations: a death can be medically well-managed and still fail the patient’s own standard if it unfolded in a way they never chose. It also explains why hospice’s structure — team-based, in the patient’s own setting, with the family included — maps so directly onto what people say they want.',
    keyPoints: [
      'Defines palliative care: any stage, alongside curative treatment',
      'Defines hospice: ≤6 months, curative treatment stopped, comfort goals',
      'States explicitly that hospice is a SUBSET of palliative care',
      'Main goal: comfort and quality of life, not cure; holistic, patient AND support system',
      'A correcting detail (not a place / live longer than predicted / 13 months bereavement / two-physician certification)',
      'IOM 1997 definition of a good death',
      'Top themes: preferences for the dying process, pain-free status, emotional well-being',
      'Interprets it — autonomy is ranked above pain, hence advance directives'],
    explanation: 'Her sheet asks "what is the main goal of hospice" and "how does hospice differ from palliative care" as separate lines. The subset relationship is the single most testable idea in that guest lecture.' },

  { quiz: 'final', topic: T10, chapter: 'L8 · L9 · L6', type: 'saq', difficulty: 'H',
    q: 'ESSAY 4. How are creativity and wisdom understood in older adulthood, and why can standard measures mislead us about both?',
    sampleAnswer:
      'The lecture distinguished imagination — mentalizing with concepts that are impossible, or probable but not yet realized — from creativity, the process harnessing imagination in which those things are actually made. Imagination is thinking it; creativity is making it.\n\nThe central claim is that creativity remains stable in later life but CHANGES FORM. It remains stable because creativity does not run on fluid ability alone: it also draws on crystallized intelligence, wisdom, expertise and life experience, all of which are maintained or increase across adulthood. What changes is what creativity looks like. The lecture named four types in older adulthood: eminent creativity (major contributions to society), creative potential and processes (flexibility in thinking), everyday creativity (hobbies, crafts, storytelling, gardening) and creative proactivity (finding new ways to navigate aging-related issues). The organizing line is that "the process of creating is more important than producing a novel product" — where youth creativity is defined as novel and original thoughts, products or processes in comparison to others, older-adult creativity is better described as valued activities participated in without a product, with emphasis on the self.\n\nThis is where measurement misleads. The standard proxy for creativity is divergent thinking, assessed with tasks like the Alternate Uses Task, where a participant lists as many uses as possible for an object. Scoring rewards fluency, flexibility, originality and elaboration — and fluency in particular is partly a speed measure. Divergent-thinking performance does decline with age, but the task depends on fluid intelligence and processing speed, precisely the abilities that decline. As her annotation put it, these are over-relied on in our measures and tasks, penalizing older adults. A declining score may therefore reflect the instrument rather than the construct. Fairer alternatives are real-constraint problem-solving tasks, such as the egg-drop challenge, and creative-proactivity scenarios drawn from actual aging-related problems.\n\nWisdom has a parallel structure. Wisdom was introduced as the synthesis of intelligence and creativity, and Baltes et al. (1992) defined it as expert-level knowledge and judgment in the fundamental pragmatics of life, with five components: factual knowledge, procedural knowledge, knowledge of life’s contexts, relativism and uncertainty. Other definitions emphasize different keywords — Erikson et al. (1986) an informed and detached concern with life in the face of death, Meacham (1990) a balance between confidence in knowledge and awareness that knowledge is fallible, Labouvie-Vief (2003) a link between personal growth and cognitive processes.\n\nThe parallel misconception is that wisdom comes automatically with age. It does not: "Age gives us opportunities for experience. It does not automatically give us wisdom." Attaining wisdom depends on the ability to integrate experiences and use them reflectively (Baltes & Staudinger, 2000). Experience is the raw material; reflection is the process. That is also why a younger adult can be wise — intellectual humility, recognizing uncertainty, and seeking and integrating others’ perspectives are not age-dependent, and some researchers argue empathy and understanding are more closely related to wisdom than age or experience.\n\nIn both cases the lesson is the same: a construct that genuinely holds or grows across adulthood can look like it is declining when it is measured with a timed, fluid-ability task, or look like it arrives for free when it is inferred from age alone.',
    keyPoints: [
      'Distinguishes imagination from creativity',
      'Creativity remains stable but CHANGES FORM; rests on crystallized intelligence, wisdom, expertise, experience',
      'Names the four types of creativity in older adulthood',
      '"The process of creating is more important than producing a novel product"',
      'Alternate Uses Task depends on fluid intelligence and processing speed → penalizes older adults',
      'Baltes et al. (1992) definition and/or its five components',
      'Age ≠ wisdom; requires integrating experience reflectively (Baltes & Staudinger, 2000)',
      'Explains how a younger adult can be wise'],
    explanation: 'Her sheet asks about creativity "and the tasks/measures used," and asks separately how you become wise, why age does not equal wisdom, and how younger adults can be wise. Both halves share one argument — the measure is not the construct.' }
];
