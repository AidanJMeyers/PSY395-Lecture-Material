import React from 'react';
import { Callout, Table, Card, Added } from '../components/Visual.jsx';

const IMG = 'L13/';

export default {
  id: 13,
  quiz: 'final',
  lectureNo: 13,
  date: 'Guest lecture · uploaded to Canvas',
  title: 'Hospice & End-of-Life Care',
  subtitle: 'Lecture 13 — Guest lecture (AdventHealth Hospice): hospice vs. palliative care, a “good death,” myths, eligibility and the team',
  sourceNote: 'Guest lecture deck “Community.Education.Hospice 11.2026” (AdventHealth Hospice), downloaded from Canvas. The review sheet says the guest lectures are fair game.',
  addedLegend: true,

  blocks: [
    {
      id: '13a',
      title: 'History of Hospice',
      subtitle: 'Kübler-Ross and the four dates to know',
      images: [
        { src: IMG + 'L13_s02.jpg', alt: 'Objectives slide', caption: 'The lecture’s stated objectives' },
        { src: IMG + 'L13_s04.jpg', alt: 'History of hospice slide', caption: 'Timeline, 1969–1982' }
      ],
      content: (
        <>
          <p>
            The name <strong>"hospice"</strong> was first applied to the care of dying patients in
            <strong> Lyon, France in 1842.</strong> The modern timeline:
          </p>
          <Table
            headers={['Year', 'Event']}
            rows={[
              [<strong key="a">1969</strong>, <span key="a2"><strong>Dr. Elisabeth Kübler-Ross</strong> published <em>On Death and Dying</em>, based on over <strong>200 interactions with dying patients</strong>. She was the driving force behind the movement for doctors and nurses to <strong>"treat the dying with dignity."</strong> In the 1970s–80s she helped initiate <strong>more than 50 hospices</strong> around the world.</span>],
              [<strong key="b">1973</strong>, <span key="b2"><strong>Dr. Balfour Mount</strong> opened the first hospice on the North American continent — Montreal, Canada, Royal Victoria Hospital.</span>],
              [<strong key="c">1974</strong>, <span key="c2">The first hospice in the <strong>United States</strong> was opened by <strong>Florence Wald, RN, MSN</strong> in <strong>Branford, Connecticut.</strong></span>],
              [<strong key="d">1982</strong>, <span key="d2"><strong>Congress includes a provision to create a Medicare hospice benefit.</strong></span>]
            ]}
          />
          <Callout kind="tip" title="Two connections you already have">
            <strong>Kübler-Ross</strong> is the source of the <strong>five stages of grief</strong> from Lecture 11
            (denial, anger, bargaining, depression, acceptance) — the deck shows her grief cycle here too.
            And <strong>1982</strong> links end-of-life care straight back to <strong>Medicare</strong> (Lecture 4):
            hospice is a Medicare benefit, which is why eligibility is defined in Medicare's terms.
          </Callout>
        </>
      )
    },
    {
      id: '13b',
      title: 'Hospice vs. Palliative Care',
      subtitle: 'Review-sheet item — the single most important distinction in this lecture',
      images: [
        { src: IMG + 'L13_s06.jpg', alt: 'Hospice versus palliative care definitions', caption: 'The two definitions' },
        { src: IMG + 'L13_s08.jpg', alt: 'Differences in palliative vs hospice care', caption: 'Who fits which' }
      ],
      content: (
        <>
          <div className="grid md:grid-cols-2 gap-3 my-3">
            <div className="border-2 border-sky-400 bg-sky-50 rounded-lg p-4">
              <div className="font-bold text-sky-900 text-lg">Palliative Care</div>
              <div className="text-sm text-sky-950 mt-1">
                A <strong>comprehensive approach to improving the quality of life</strong> for individuals living with
                <strong> serious or potentially life-limiting illness.</strong>
              </div>
            </div>
            <div className="border-2 border-violet-400 bg-violet-50 rounded-lg p-4">
              <div className="font-bold text-violet-900 text-lg">Hospice Care</div>
              <div className="text-sm text-violet-950 mt-1">
                A <strong>specialized type of palliative care</strong> for patients suffering from <strong>incurable
                illness or multiple illnesses with a life expectancy of six months or less.</strong>
              </div>
            </div>
          </div>
          <Callout kind="danger" title="The relationship — get this right">
            <strong>Hospice IS palliative care.</strong> It is a <em>subset</em>, not a parallel alternative. All
            hospice is palliative; not all palliative care is hospice. The two differences that define the subset:
            <strong> a prognosis of six months or less</strong>, and <strong>no longer seeking aggressive curative
            treatment.</strong>
          </Callout>
          <Card title="Both palliative and hospice care help with (slide)">
            <ul className="list-disc ml-5 space-y-0.5 text-sm">
              <li>Better understanding of the illness</li>
              <li>Improving comfort and well-being</li>
              <li>Managing pain and symptoms, minimizing stress</li>
              <li>Making decisions about care</li>
              <li>Providing emotional and spiritual support</li>
            </ul>
          </Card>
          <Table
            headers={['Palliative care is for patients who…', 'Hospice care is for patients who…']}
            rows={[
              ['Are living with a life-limiting illness', 'Are dealing with a life-limiting illness with a likely prognosis of six months or less'],
              ['Have a skilled need that requires symptom management', <strong key="a">Are no longer seeking aggressive curative treatment</strong>],
              [<strong key="b">Are receiving active treatment</strong>, 'Have established goals of comfort care'],
              ['Have unclear goals of care', 'Have repeated hospitalizations'],
              ['Have complicated acute symptom management', '']
            ]}
          />
          <Callout kind="tip" title="One-line answer for the exam">
            <strong>Palliative care can be given at any stage of a serious illness and alongside curative
            treatment. Hospice is palliative care for the last six months, once curative treatment has stopped and
            the goal is comfort.</strong> The main goal of hospice is <strong>comfort and quality of life, not
            cure.</strong>
          </Callout>
        </>
      )
    },
    {
      id: '13c',
      title: 'What Is a “Good Death”?',
      subtitle: 'The IOM definition and the 11 core themes',
      images: [
        { src: IMG + 'L13_s10.jpg', alt: 'A good death slide', caption: 'Institute of Medicine (1997) definition' },
        { src: IMG + 'L13_s12.jpg', alt: '11 core themes of a good death', caption: 'The 11 themes and the top three' }
      ],
      content: (
        <>
          <Callout kind="info" title="Institute of Medicine (1997) — quotable definition">
            A good death is one that is <strong>"free from avoidable distress and suffering for patient, family, and
            caregivers, in general accord with the patient's and family's wishes, and reasonably consistent with
            clinical, cultural, and ethical standards."</strong>
            <div className="text-xs mt-1">Field M.J. &amp; Cassel C.K. (1997), <em>Approaching Death: Improving Care at the End of Life.</em></div>
          </Callout>
          <p>
            The components slide frames "successful dying" around <strong>preferences for the dying process</strong>:
            <strong> where?</strong>, <strong>who is present?</strong>, <strong>treatment preferences</strong>, and
            <strong> control over treatment.</strong>
          </p>
          <p className="mt-3"><strong>The 11 core themes of a good death:</strong></p>
          <div className="grid sm:grid-cols-2 gap-1.5 my-2 text-sm">
            {['1. Preferences for a specific dying process', '2. Pain-free status', '3. Religion', '4. Spirituality', '5. Emotional well-being', '6. Life completion', '7. Treatment preferences', '8. Dignity', '9. Family', '10. Quality of life', '11. Relationship with Health Care Proxy (HCP)'].map((t) => (
              <div key={t} className="border border-emerald-200 bg-emerald-50 rounded px-2 py-1 text-emerald-900">{t}</div>
            ))}
          </div>
          <Callout kind="danger" title="The top three across all stakeholder groups">
            <strong>Preferences for the dying process (94% of reports) · pain-free status (81%) · emotional
            well-being (64%).</strong>
          </Callout>
          <Added title="What the top three tell you">
            The highest-ranked theme is not being pain-free — it is <strong>having the dying process go the way the
            person wanted</strong>. That is an argument about <strong>autonomy and control</strong>, and it is why
            advance directives, health care surrogates and conversations about goals of care matter so much. Note the
            connection to Lecture 5: a <strong>health care proxy</strong> is one of the "less restrictive
            alternatives" to guardianship, and theme 11 makes the relationship with that proxy part of the definition
            of dying well.
          </Added>
        </>
      )
    },
    {
      id: '13d',
      title: 'Hospice Myths vs. Facts',
      subtitle: 'Nine myths, each with its correction — prime exam material',
      images: [
        { src: IMG + 'L13_s13.jpg', alt: 'Hospice myths slide', caption: 'Nine common myths' },
        { src: IMG + 'L13_s14.jpg', alt: 'Hospice facts slide', caption: 'The corrections' }
      ],
      content: (
        <>
          <Table
            headers={['Myth', 'Fact']}
            rows={[
              ['Hospice gives you medications to speed up your death', 'Hospice provides enough medication to relieve pain and suffering, trying hard not to give so much that people aren’t awake. Morphine is given in small doses, judged by comfort.'],
              ['Hospice is expensive', 'Hospice is a Medicare and Medicaid benefit and is also covered by most private insurance plans.'],
              ['You can only have hospice if you have cancer', 'Cancer used to be the main reason, but now people with many conditions — heart failure, lung problems, dementia — use hospice.'],
              [<strong key="a">You will die sooner if you have hospice</strong>, <strong key="a2">Actually, people who engage hospice tend to live LONGER than predicted.</strong>],
              ['Hospice only takes care of the patient’s medical needs', 'Hospice provides "holistic" care — physical, emotional, spiritual and social needs of the patient AND their support system.'],
              ['Hospice means you’re giving up', '"Don’t count the days. Make the days count." Hospice is about living as well as you can for as long as you live.'],
              [<strong key="b">Hospice is a place</strong>, <strong key="b2">Hospice can be wherever patients are — home, assisted living, nursing home, hospital, and even homeless.</strong>],
              ['Hospice takes away all your medications', 'Hospice works with you and your doctor to stop medications that aren’t helping any more, and keeps many — especially those that provide comfort.'],
              ['You have to give up all other medical treatment', 'People in hospice stop aggressive treatments like chemotherapy, but can go on treating most other medical conditions.']
            ]}
          />
          <Callout kind="danger" title="The two most counterintuitive — expect one on the exam">
            <strong>1. Hospice is a philosophy of care, not a place.</strong> It is delivered wherever the patient is.
            <br />
            <strong>2. People who engage hospice tend to live LONGER than predicted</strong> — not shorter. Likely
            because symptom control, avoided hospitalizations and avoided aggressive treatment reduce burden on an
            already fragile body.
          </Callout>
        </>
      )
    },
    {
      id: '13e',
      title: 'Eligibility & the Medicare Hospice Benefit',
      subtitle: 'The four requirements, and what is and is not covered',
      images: [
        { src: IMG + 'L13_s16.jpg', alt: 'Who qualifies under the Medicare Hospice Benefit', caption: 'Four requirements' },
        { src: IMG + 'L13_s18.jpg', alt: 'Benefits covered by hospice', caption: 'What hospice covers' },
        { src: IMG + 'L13_s21.jpg', alt: 'Benefits not covered by hospice', caption: 'What it does not cover' }
      ],
      content: (
        <>
          <Callout kind="info" title="Who qualifies">
            A patient may qualify if they are <strong>expected to live 6 months or less given their natural disease
            process.</strong> Under the <strong>Medicare Hospice Benefit</strong>, four requirements:
            <ol className="list-decimal ml-5 mt-1 space-y-1">
              <li><strong>Two physicians certify</strong> a life expectancy of 6 months or less — one must be a hospice or medical director, the other the patient's chosen hospice attending. (If the patient does not choose an attending, only one certification is required.)</li>
              <li><strong>Eligible for Medicare Part A.</strong></li>
              <li>The patient or authorized representative <strong>signs a Hospice Election Statement.</strong></li>
              <li>Care comes from a <strong>Medicare-approved hospice program.</strong></li>
            </ol>
          </Callout>
          <Callout kind="tip" title="Note which Part">
            <strong>Part A</strong> — hospital insurance (Lecture 4). That makes sense: Part A covers inpatient care,
            skilled nursing, <em>and</em> hospice. The hospice <strong>acts as the primary manager of all care related
            to the terminal prognosis</strong>; care for unrelated conditions continues to be covered outside the
            benefit.
          </Callout>
          <div className="grid md:grid-cols-2 gap-3 my-3">
            <div className="border-2 border-emerald-300 bg-emerald-50 rounded-lg p-3">
              <div className="font-bold text-emerald-900 mb-1">Covered by hospice</div>
              <ul className="list-disc ml-5 text-sm text-emerald-950 space-y-0.5">
                <li><strong>Clinical:</strong> nursing visits, hospice aide services, physician oversight, medication and symptom management</li>
                <li><strong>Emotional &amp; spiritual:</strong> social work, chaplain, bereavement support</li>
                <li><strong>Equipment &amp; supplies:</strong> hospital beds, oxygen, wheelchairs, wound care, incontinence supplies</li>
                <li><strong>24/7 availability:</strong> on-call nursing, after-hours symptom management, crisis intervention</li>
              </ul>
            </div>
            <div className="border-2 border-red-300 bg-red-50 rounded-lg p-3">
              <div className="font-bold text-red-900 mb-1">NOT covered by hospice</div>
              <ul className="list-disc ml-5 text-sm text-red-950 space-y-0.5">
                <li><strong>Curative treatment</strong></li>
                <li><strong>Room and board</strong> (unless respite or GIP level of care)</li>
                <li>Medications unrelated to the hospice diagnosis and deemed not covered by the hospice physician</li>
                <li>ER, inpatient or ambulance care unless arranged by the hospice and deemed hospice-related and approved</li>
              </ul>
            </div>
          </div>
          <Callout kind="warn" title="“Room and board is not covered” surprises people">
            Hospice covers the <em>care</em>, not the <em>residence</em>. A patient in a nursing home still pays for
            the nursing home — which is where <strong>Medicaid</strong> comes in as the main payer for long-term care
            (Lecture 4). Dual eligibility matters enormously at end of life.
          </Callout>
        </>
      )
    },
    {
      id: '13f',
      title: 'The Interdisciplinary Team & Family Support',
      subtitle: 'Who delivers hospice, and what families receive',
      images: [
        { src: IMG + 'L13_s19.jpg', alt: 'The hospice interdisciplinary team', caption: 'Six roles' },
        { src: IMG + 'L13_s20.jpg', alt: 'Supporting the family through the journey', caption: 'Family support and bereavement' }
      ],
      content: (
        <>
          <Table
            headers={['Role', 'Contribution']}
            rows={[
              ['Registered Nurse (RN)', 'Symptom management, care coordination, patient and caregiver education, ongoing assessments'],
              ['Hospice Aide', 'Personal care assistance, bathing and grooming, observation and reporting'],
              ['Social Worker', 'Emotional support, counseling, community resources, advance care planning'],
              ['Chaplain', 'Spiritual support, emotional support, legacy work and end-of-life discussions'],
              ['Physician / NP', 'Oversight of hospice care, medication orders, symptom management recommendations'],
              ['Volunteers', 'Companionship, respite support, special projects and patient engagement']
            ]}
          />
          <Callout kind="danger" title="Family support — note the bereavement number">
            Hospice supports families with caregiver education, emotional support, <strong>respite
            opportunities</strong>, end-of-life preparation, guidance during the dying process, and
            <strong> bereavement services for at least 13 months after death.</strong>
          </Callout>
          <Callout kind="tip" title="Why 13 months matters">
            Thirteen months carries the family past the <strong>first anniversary</strong> of the death — typically
            the hardest milestone. It also reflects that the <strong>unit of care in hospice is the patient AND their
            support system</strong>, which is what "holistic" means on the facts slide. Connect this to Lecture 11:
            the <strong>widowhood effect</strong> concentrates mortality risk in the first year, so bereavement
            support in exactly that window is a clinical intervention, not a courtesy.
          </Callout>
        </>
      )
    },
    {
      id: '13g',
      title: 'Risk Factors & Caring for Veterans with PTSD',
      subtitle: 'The suicide-risk profile this deck gives, and the veteran-specific material',
      images: [
        { src: IMG + 'L13_s23.jpg', alt: 'Factors that may increase risk', caption: 'Risk factors in hospice patients' },
        { src: IMG + 'L13_s24.jpg', alt: 'PTSD and veterans slide', caption: 'Why PTSD resurfaces at end of life' }
      ],
      content: (
        <>
          <Callout kind="danger" title="Risk factors — compare with the other guest lecture">
            <strong>Age 75 and older · White · Male · Veteran</strong> · history of depression/PTSD · disease
            progression · new change in physical/mental/cognitive status · increased or hard-to-manage pain and
            symptoms · significant life changes · history of alcohol/drug misuse · rural setting · living
            alone/limited support · impulse control issues · <strong>owns or has a gun readily available</strong> ·
            prior attempts of self-harm.
            <p className="mt-2">
              The first four match the review-sheet question almost exactly: the highest-risk profile in the U.S. is
              an <strong>older white male</strong> — and Lecture 14 gives the specific finding that
              <strong> men 75 and older have the highest suicide rate of any age group in the U.S.</strong>
            </p>
          </Callout>
          <Card title="PTSD and veterans">
            <p className="text-sm"><strong>Risk factors:</strong> combat exposure, deployment experiences, military sexual trauma (MST), prior mental health conditions.</p>
            <p className="text-sm mt-1"><strong>End-of-life triggers — symptoms may re-emerge due to:</strong> loss of independence, increased vulnerability, medication changes, cognitive decline, unresolved trauma.</p>
            <p className="text-sm mt-1"><strong>How it presents:</strong> hypervigilance, anxiety, anger, nightmares, sleep disturbances, social withdrawal, depression, substance use history, grief reactions.</p>
            <p className="text-sm mt-1"><strong>Team response:</strong> maintain calm communication; avoid sudden touch or startling approaches; provide emotional support; engage social work and chaplain services.</p>
          </Card>
          <Callout kind="tip" title="Communicating with veterans">
            Ask <strong>open-ended questions</strong> — "Have you served in the military?", "What was your role?",
            "How did military service influence your life?" Best practices: <strong>let the veteran guide the
            conversation, never force disclosure of traumatic experiences, and respect individual preferences</strong>
            about discussing service. The closing takeaway: <em>the goal is not to treat the veteran's service, but to
            honor the person, support the family, and provide compassionate end-of-life care.</em>
          </Callout>
          <Added title="Why trauma resurfaces at the end of life">
            The listed triggers share a theme: <strong>loss of control</strong>. PTSD is organized around threat and
            helplessness, and dying reinstates exactly those conditions — being physically dependent, handled by
            strangers, medicated, confused. Add cognitive decline, which weakens the coping strategies and avoidance
            a person has used for fifty years, and material that was successfully managed for decades can return.
            This is also why <strong>life review</strong> (Lecture 14) can be both powerful and risky here.
          </Added>
        </>
      )
    }
  ],

  keyReview: {
    vocab: [
      { term: 'Palliative care', tag: 'definition', tagColor: 'sky', def: 'A comprehensive approach to improving quality of life for individuals living with serious or potentially life-limiting illness. Can be given alongside active/curative treatment, at any stage.' },
      { term: 'Hospice care', tag: 'definition', tagColor: 'violet', def: 'A SPECIALIZED TYPE of palliative care for patients with incurable illness or multiple illnesses and a life expectancy of SIX MONTHS OR LESS, no longer seeking aggressive curative treatment. Main goal: comfort and quality of life.' },
      { term: 'A “good death” (IOM, 1997)', tag: 'quote', tagColor: 'green', def: '“Free from avoidable distress and suffering for patient, family, and caregivers, in general accord with the patient’s and family’s wishes, and reasonably consistent with clinical, cultural, and ethical standards.”' },
      { term: 'Top 3 good-death themes', tag: 'numbers', tagColor: 'amber', def: 'Preferences for the dying process (94%), pain-free status (81%), emotional well-being (64%).' },
      { term: 'Medicare Hospice Benefit', tag: 'eligibility', tagColor: 'red', def: 'Two physicians certify ≤6 months; eligible for Medicare PART A; signs a Hospice Election Statement; care from a Medicare-approved hospice program.' },
      { term: 'Bereavement services', tag: 'numbers', tagColor: 'amber', def: 'Provided for at least 13 months after death — carrying the family past the first anniversary.' },
      { term: 'Kübler-Ross (1969)', tag: 'history', tagColor: 'green', def: 'Published On Death and Dying from 200+ interactions with dying patients; drove the movement to "treat the dying with dignity"; helped initiate 50+ hospices.' },
      { term: 'Hospice firsts', tag: 'history', tagColor: 'green', def: '1842 name first used in Lyon, France. 1973 Dr. Balfour Mount, Montreal (first in North America). 1974 Florence Wald, Branford CT (first in U.S.). 1982 Congress creates the Medicare hospice benefit.' },
      { term: 'Hospice is not a place', tag: 'myth', tagColor: 'red', def: 'Hospice can be wherever patients are — home, assisted living, nursing home, hospital, even homeless. It is a philosophy of care.' },
      { term: 'Hospice and survival', tag: 'myth', tagColor: 'red', def: 'People who engage hospice tend to live LONGER than predicted — not shorter.' }
    ],
    laws: [
      { name: 'Hospice vs. palliative — the relationship', desc: 'Hospice IS a subset of palliative care. All hospice is palliative; not all palliative care is hospice. The two defining differences: prognosis of six months or less, and no longer pursuing aggressive curative treatment.' },
      { name: 'Both help with', desc: 'Better understanding of the illness; improving comfort and well-being; managing pain and symptoms, minimizing stress; making decisions about care; emotional and spiritual support.' },
      { name: 'Not covered by hospice', desc: 'Curative treatment; room and board (unless respite or GIP); medications unrelated to the hospice diagnosis; ER/inpatient/ambulance unless arranged and approved by the hospice.' },
      { name: 'Hospice risk factors', desc: 'Age 75+, White, male, veteran, history of depression/PTSD, disease progression, hard-to-manage pain, living alone, rural, gun readily available, prior self-harm attempts.' }
    ],
    methods: [
      { name: 'Hospice vs. palliative in one line', expand: 'Subset, not alternative', desc: 'Palliative = any stage, alongside curative treatment. Hospice = last 6 months, curative treatment stopped, goal is comfort.' },
      { name: 'The interdisciplinary team', expand: 'RN · Aide · SW · Chaplain · MD/NP · Volunteers', desc: 'Nursing and symptom management; personal care; counseling and advance care planning; spiritual and legacy work; medical oversight; companionship and respite.' },
      { name: 'Why 13 months of bereavement', expand: 'Past the first anniversary', added: true, desc: 'The first year carries the highest mortality risk for a surviving spouse (the widowhood effect), so support through month 13 is clinical, not ceremonial.' }
    ]
  },

  questions: [
    { q: 'What is the relationship between hospice and palliative care?', type: 'mcq', difficulty: 'M',
      choices: [
        'They are completely separate approaches',
        'Hospice is a specialized type of palliative care for patients with a prognosis of six months or less',
        'Palliative care is a type of hospice care',
        'They are two names for the same service'],
      correct: 1,
      explanation: 'Hospice IS palliative care — a subset. All hospice is palliative; not all palliative care is hospice. The defining differences are a prognosis of ≤6 months and no longer seeking aggressive curative treatment.' },
    { q: 'Explain the difference between hospice and palliative care, and state the main goal of hospice.', type: 'saq', difficulty: 'H',
      sampleAnswer: 'Palliative care is a comprehensive approach to improving quality of life for people living with a serious or potentially life-limiting illness. It can be provided at any stage of that illness and alongside active, curative treatment, and it suits patients who have skilled symptom-management needs, unclear goals of care, or complicated acute symptoms.\n\nHospice care is a specialized type of palliative care for patients with an incurable illness, or multiple illnesses, and a life expectancy of six months or less. The two things that distinguish it are the prognosis and the fact that the patient is no longer seeking aggressive curative treatment; instead they have established goals of comfort care.\n\nThe main goal of hospice is comfort and quality of life rather than cure — "Don’t count the days. Make the days count." Both share goals of understanding the illness, improving comfort, managing pain and symptoms, supporting decisions, and providing emotional and spiritual support. Importantly, hospice is a philosophy of care rather than a place, and patients who enroll tend to live longer than predicted.',
      keyPoints: [
        'Palliative = quality of life for serious/life-limiting illness, any stage, alongside curative treatment',
        'Hospice = specialized palliative care, prognosis of 6 months or less',
        'Hospice requires stopping aggressive curative treatment; goals of comfort care',
        'Hospice is a SUBSET of palliative care',
        'Main goal of hospice: comfort/quality of life, not cure'],
      explanation: 'The review sheet asks explicitly for the main goal of hospice and how it differs from palliative care — this is near-certain to be one of the four essays.' },
    { q: 'Which statement about hospice is TRUE?', type: 'mcq', difficulty: 'M',
      choices: [
        'Hospice is a specific facility patients move into',
        'Patients in hospice tend to die sooner than predicted',
        'Hospice can be delivered wherever patients are — home, assisted living, nursing home, hospital, even homeless',
        'Hospice only serves cancer patients'],
      correct: 2,
      explanation: 'Hospice is a philosophy of care, not a place. Patients tend to live LONGER than predicted, and while cancer used to be the main reason for enrollment, heart failure, lung disease and dementia are now common.' },
    { q: 'Under the Medicare Hospice Benefit, how many physicians must certify a prognosis of six months or less, and which Medicare Part must the patient be eligible for?', type: 'mcq', difficulty: 'H',
      choices: ['One physician; Part B', 'Two physicians; Part A', 'Two physicians; Part D', 'Three physicians; Part A'],
      correct: 1,
      explanation: 'Two physicians — one must be a hospice or medical director, the other the patient’s chosen hospice attending (only one certification if no attending is chosen). The patient must be eligible for Medicare Part A, which is hospital insurance and also covers hospice.' },
    { q: 'Define a "good death" per the Institute of Medicine, and name the three themes rated most important.', type: 'saq', difficulty: 'M',
      sampleAnswer: 'The Institute of Medicine (1997) defined a good death as one that is "free from avoidable distress and suffering for patient, family, and caregivers, in general accord with the patient’s and family’s wishes, and reasonably consistent with clinical, cultural, and ethical standards."\n\nAcross all stakeholder groups, the top three of the eleven core themes were preferences for the dying process, appearing in 94% of reports; pain-free status at 81%; and emotional well-being at 64%. Notably the highest-rated theme is not being pain-free but having the dying process go as the person wished, which is fundamentally about autonomy and control — and it is why advance directives, treatment preferences, and the relationship with a health care proxy are part of the definition of dying well.',
      keyPoints: ['IOM definition — free from avoidable distress/suffering, in accord with wishes, consistent with standards', 'Preferences for the dying process (94%)', 'Pain-free status (81%)', 'Emotional well-being (64%)'],
      explanation: 'The definition is quotable and the three percentages are specific — good MC or essay material.' },
    { q: 'Which is NOT covered by the hospice benefit?', type: 'mcq', difficulty: 'H',
      choices: ['Nursing visits and hospice aide services', 'Hospital beds, oxygen and wheelchairs', 'Room and board (except respite or GIP level of care)', 'Bereavement support for the family'],
      correct: 2,
      explanation: 'Hospice covers the CARE, not the RESIDENCE. Also not covered: curative treatment, medications unrelated to the hospice diagnosis, and ER/inpatient/ambulance care unless arranged and approved by the hospice. Long-term room and board is typically where Medicaid comes in.' },
    { q: 'Hospice risk-factor lists identify which demographic profile as highest risk?', type: 'mcq', difficulty: 'M',
      choices: ['Young, female, urban', 'Age 75 and older, White, male, veteran', 'Age 65–70, female, veteran', 'Any age with no prior mental health history'],
      correct: 1,
      explanation: 'Age 75+, White, male, veteran — alongside history of depression/PTSD, living alone, rural setting, and access to a firearm. This matches the finding in Lecture 14 that men 75 and older have the highest suicide rate of any age group in the U.S.' }
  ]
};
