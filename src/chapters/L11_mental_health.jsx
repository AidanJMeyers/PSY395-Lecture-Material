import React from 'react';
import { Callout, Table, Card, Added } from '../components/Visual.jsx';

const IMG = 'L11/';

export default {
  id: 11,
  quiz: 5,
  lectureNo: 11,
  date: 'Mon, Oct 19 & Wed, Oct 21',
  title: 'Mental Health in Older Adulthood',
  subtitle: 'Lecture 11 — Normative trends, geropsychology, anxiety, depression, grief, elder mistreatment and fraud',
  sourceNote: 'Student decks “Mental Health Day 1” and “Mental Health Day 2,” downloaded from Canvas.',
  addedLegend: true,

  blocks: [
    {
      id: '11a',
      title: 'Normative Mental Health Trends — Aging Is Not Decline',
      subtitle: 'The positivity effect and the U-shaped happiness curve',
      images: [
        { src: IMG + 'L11_s01.jpg', alt: 'Normative mental health trends slide', caption: 'High life satisfaction, the positivity effect, and positive self-perceptions' },
        { src: IMG + 'L11_s02.jpg', alt: 'The shape of happiness charts', caption: 'Blanchflower & Oswald (2017) U-curve, plus 2005–18 vs. 2022 life satisfaction by age' }
      ],
      content: (
        <>
          <Callout kind="info" title="From the slide">
            <ul className="list-disc ml-5 space-y-1">
              <li>Older adults <strong>report high life satisfaction and emotional well-being</strong>.</li>
              <li><strong>Positivity effect</strong> — a shift of focus to <strong>meaningful events, experiences, and goals</strong>.</li>
              <li><strong>Positive self-perceptions of aging are associated with greater longevity.</strong></li>
            </ul>
          </Callout>
          <Callout kind="danger" title="That third bullet is on the final review sheet">
            "What is the importance of having a positive perception of aging?" — the number comes from the guest
            lecture: <strong>people with more positive views of aging lived 7.5 years longer</strong> (Levy et al.,
            2002). See Lecture 14.
          </Callout>
          <Added title="The two charts, read out">
            <p>
              <strong>Left (Blanchflower &amp; Oswald, 2017):</strong> happiness plotted against age across seven major
              surveys. Every line traces the same <strong>U-shape</strong> — high in youth, bottoming out around the
              <strong> late 40s/early 50s</strong>, then climbing again through later life.
            </p>
            <p>
              <strong>Right:</strong> average life satisfaction by age, comparing <strong>2005–18</strong> (green) with
              <strong> 2022</strong> (red). In 2022 the U-shape is gone — satisfaction among the youngest adults
              collapsed, so the curve now rises almost monotonically with age. This is the same pattern you saw from
              the despair side in Lecture 2's midlife-crisis chart, and it fits the COVID brain-aging finding in
              Lecture 7: a <strong>normative history-graded influence</strong> reshaping an age pattern.
            </p>
            <p>
              <strong>Why the positivity effect happens:</strong> this is <strong>socioemotional selectivity theory</strong>
              (Lecture 1) at the attentional level — when time feels limited, older adults preferentially attend to and
              remember positive over negative information.
            </p>
          </Added>
        </>
      )
    },
    {
      id: '11b',
      title: 'Geropsychology',
      subtitle: 'Review-sheet item: gerontology vs. geropsychology',
      images: [{ src: IMG + 'L11_s03.jpg', alt: 'Geropsychology slide', caption: 'APA definition' }],
      content: (
        <>
          <Callout kind="info" title="From the slide (APA)">
            <strong>Geropsychologists provide services to older adults, their families, and social service and
            residential organizations.</strong> They typically assist in treating <strong>anxiety and depression;
            dementia and related lifestyle changes; coping with grief, loss, chronic illness, and end-of-life care;
            and adjustments to age-related stressors.</strong>
            <div className="text-xs mt-1">Source cited on the slide: Pikes Peak Geropsychology Knowledge and Skill Assessment Tool, v1.4</div>
          </Callout>
          <Callout kind="danger" title="The three-way distinction the review sheet asks for">
            <Table
              headers={['Term', 'What it is', 'Who does it']}
              rows={[
                [<strong key="a">Gerontology</strong>, 'The multidisciplinary scientific STUDY of aging across the lifespan — holistic, "not simply medical"', 'Researchers, program developers (often PhD)'],
                [<strong key="b">Geriatrics</strong>, 'The branch of MEDICINE for prevention, diagnosis and treatment of aging-related disease', 'Physicians (MD)'],
                [<strong key="c">Geropsychology</strong>, 'The branch of PSYCHOLOGY delivering mental-health services to older adults and their families', 'Psychologists (clinical practice)']
              ]}
            />
            <p className="mt-2">
              One line: <strong>gerontology studies aging, geriatrics treats the body, geropsychology treats the mind.</strong>
            </p>
          </Callout>
        </>
      )
    },
    {
      id: '11c',
      title: 'Prevalence of Mental Disorders in Older Adulthood',
      subtitle: 'The number and the risk factors',
      images: [{ src: IMG + 'L11_s04.jpg', alt: 'Prevalence slide', caption: 'Global prevalence and risk factors' }],
      content: (
        <>
          <Callout kind="danger" title="Statistic">
            <strong>14.75% of global adults 70+ in 2023 were living with a mental health disorder.</strong>
          </Callout>
          <p><strong>Risk factors listed on the slide:</strong></p>
          <div className="grid sm:grid-cols-2 gap-1.5 my-2 text-sm">
            {['Bereavement', 'Reduced sense of purpose', 'Declines in ability', 'Ageism', 'Social isolation and loneliness', 'Abuse', 'Lack of access to quality support and services', 'Chronic disease', 'Substance use problems'].map((t) => (
              <div key={t} className="border border-amber-200 bg-amber-50 rounded px-2 py-1 text-amber-900">{t}</div>
            ))}
          </div>
          <Callout kind="tip" title="Her bolded point">
            <strong>Link between physical &amp; mental health.</strong> Notice how many risk factors are physical
            (chronic disease, declines in ability) or social (isolation, ageism, abuse) rather than psychological —
            this is the <strong>biopsychosocial model</strong> from Lecture 1 applied to mental health, and
            <strong> ageism appearing as a risk factor</strong> ties directly to Lecture 3 and to the guest lecture.
          </Callout>
        </>
      )
    },
    {
      id: '11d',
      title: 'Anxiety Disorders',
      subtitle: 'Adaptive vs. maladaptive, prevalence, treatments and measures',
      images: [
        { src: IMG + 'L11_s05.jpg', alt: 'Anxiety disorders slide', caption: 'Types and the adaptive/maladaptive distinction' },
        { src: IMG + 'L11_s06.jpg', alt: 'Anxiety in older adulthood slide', caption: 'Prevalence and treatments' },
        { src: IMG + 'L11_s08.jpg', alt: 'Geriatric Anxiety Scale and Beck Anxiety Inventory', caption: 'Two anxiety measures shown in class' }
      ],
      content: (
        <>
          <p>
            The disorders named: <strong>generalized anxiety disorder, social anxiety disorder, panic disorder, and
            specific phobias.</strong>
          </p>
          <Callout kind="info" title="Adaptive vs. maladaptive — the slide's framing">
            <p><strong>Adaptive:</strong> feeling nervous <em>keeps us alive</em> — e.g., leaving an overcrowded room with only one exit.</p>
            <p className="mt-1"><strong>Maladaptive:</strong> when we <em>continue to stay in the survival state with no present danger</em> and <strong>rearrange our lives to avoid specific stimuli.</strong></p>
          </Callout>
          <Callout kind="danger" title="Key prevalence fact">
            <strong>The rate of occurrence in older adulthood is approximately the same as the general population.</strong>
            Symptoms and treatments are similar to younger adults, <strong>however additional considerations are needed
            for this population.</strong>
          </Callout>
          <Table
            headers={['Treatment', 'Type']}
            rows={[
              ['SSRIs (e.g., Zoloft)', 'Medication'],
              ['Benzodiazepines (e.g., Xanax)', 'Medication'],
              ['Cognitive behavioral therapy (CBT)', 'Psychotherapy'],
              ['Exposure and response prevention (ERP)', 'Psychotherapy'],
              ['Stress reduction techniques (e.g., meditation)', 'Behavioral']
            ]}
          />
          <Added title="What “additional considerations” means — and the two scales">
            <ul className="list-disc ml-5 space-y-1">
              <li><strong>Benzodiazepines are risky in older adults</strong> — they raise fall, fracture, confusion and dependence risk, and are on the Beers Criteria list of medications to avoid in this population. That is the single biggest "additional consideration."</li>
              <li><strong>Polypharmacy and slower drug metabolism</strong> mean more interactions and side effects.</li>
              <li><strong>Symptoms get misattributed</strong> — a racing heart or shortness of breath is blamed on cardiac illness, and worry about falls, money or being a burden can be dismissed as "realistic" rather than treated.</li>
              <li><strong>The measures:</strong> the slide shows the <strong>Geriatric Anxiety Scale (GAS; Segal, 2020)</strong>, written specifically for older adults — note items like "I was afraid of becoming a burden to my family or children" — alongside the general-purpose <strong>Beck Anxiety Inventory (BAI)</strong>. The GAS exists precisely because general measures miss age-specific content.</li>
            </ul>
          </Added>
        </>
      )
    },
    {
      id: '11e',
      title: 'OCD & Hoarding Disorder',
      subtitle: 'The cognitive component and a late-onset pattern',
      images: [{ src: IMG + 'L11_s09.jpg', alt: 'Older adults with OCD slide', caption: 'OCD and hoarding in later life' }],
      content: (
        <>
          <ul className="list-disc ml-6 space-y-1">
            <li><strong>Comorbidity with depression.</strong></li>
            <li>Those with <strong>checking compulsions</strong> appear to have <strong>poorer memory / confidence in their memory</strong> — highlighting the <strong>cognitive component</strong>.</li>
            <li><strong>Hoarding disorder</strong>, closely related to OCD, has symptoms that <strong>worsen over the years of adulthood</strong>.</li>
            <li><strong>Nearly 1/4 of people diagnosed with hoarding disorder show first signs after 40.</strong></li>
          </ul>
          <Callout kind="tip" title="Why the memory point matters">
            This is a nice tie to Lecture 6: checking compulsions are maintained partly by <strong>low confidence in
            memory</strong>, not just anxiety — and repeated checking actually <em>reduces</em> memory confidence
            further, creating a loop. It also means an older adult who checks repeatedly may be showing OCD rather
            than early dementia, which matters for differential diagnosis.
          </Callout>
        </>
      )
    },
    {
      id: '11f',
      title: 'Depression: DSM-IV → DSM-5 and Risk Factors',
      subtitle: 'What changed, and what clinicians must consider in older adults',
      images: [
        { src: IMG + 'L11_s18.jpg', alt: 'DSM-4 to DSM-5 depression changes table', caption: 'Changes from DSM-IV to DSM-5' },
        { src: IMG + 'L11_s19.jpg', alt: 'Major depressive disorder in older adulthood', caption: 'Health and environmental risk factors' }
      ],
      content: (
        <>
          <Callout kind="danger" title="The single most important DSM change for this course">
            <strong>DSM-IV: bereavement was EXCLUDED as a criterion for major depressive disorder. DSM-5: bereavement
            is no longer excluded</strong> and is discussed as <strong>possibly contributing to</strong> major
            depressive disorder.
          </Callout>
          <Table
            headers={['Category', 'Change']}
            rows={[
              [<strong key="a">Bereavement exclusion</strong>, <strong key="a2">Removed — bereavement may now contribute to an MDD diagnosis</strong>],
              ['Major depressive disorder', 'No changes (specifiers added)'],
              ['Substance/medication-induced depressive disorder', 'No changes'],
              ['Depressive disorder due to another medical condition', 'No changes'],
              ['Chronic MDD + dysthymic disorder', 'Merged and renamed persistent depressive disorder'],
              ['New disorders', 'Premenstrual dysphoric disorder; disruptive mood dysregulation disorder (DMDD)'],
              ['New specifiers', '"Mixed features" for bipolar and depressive disorders; "anxious distress"']
            ]}
          />
          <p className="mt-3"><strong>When assessing depression risk in older adults, clinicians should consider:</strong></p>
          <Table
            headers={['Risk factor', 'Citation on the slide']}
            rows={[
              ['Mobility limitations and pain', '—'],
              ['Diabetes, hypertension & stroke history', 'Kokkeler et al., 2019; Xekardaki et al., 2012'],
              ['Sensory impairments, sleep disturbance, and tooth loss', 'Rouxel et al., 2017'],
              ['Deficiency in vitamins D & K', 'Bolzetta et al., 2019'],
              ['Living in long-term care institutions', 'Chau et al., 2019']
            ]}
          />
          <Added title="Why the bereavement change matters so much here">
            Under DSM-IV, a grieving widow could not be diagnosed with MDD within the bereavement window — the
            assumption being that her symptoms were "normal." The change recognizes that losing a spouse can
            <strong> trigger</strong> genuine major depression, and that withholding diagnosis withholds treatment from
            exactly the group most at risk. Critics counter that it risks <em>medicalizing normal grief</em>. Both
            sides are worth a sentence in an essay. Note also that <strong>tooth loss and vitamin deficiency</strong>
            appearing on a depression risk list is another example of the physical–mental link from block 11c.
          </Added>
        </>
      )
    },
    {
      id: '11g',
      title: 'Widowhood & the Widowhood Effect',
      subtitle: 'A striking, highly testable set of numbers',
      images: [
        { src: IMG + 'L11_s20.jpg', alt: 'Widowhood slide', caption: 'Katsiferis et al. (2023)' },
        { src: IMG + 'L11_s21.jpg', alt: 'Widowhood effect theories slide', caption: 'Why it occurs' }
      ],
      content: (
        <>
          <Callout kind="info" title="Definitions">
            <strong>Widowhood</strong> is when someone's spouse dies and they do not remarry (the other deck adds:
            <em> widow = a legal status</em>). The <strong>"widowhood effect"</strong> is an
            <strong> increased risk of dying following the passing of a spouse.</strong>
          </Callout>
          <Callout kind="danger" title="Katsiferis et al. (2023) — know these numbers">
            An analysis of data from <strong>nearly one million people aged 65+</strong> found that the
            <strong> younger people were when their spouse died, the more likely they were to die within a year.</strong>
            <ul className="list-disc ml-5 mt-1">
              <li><strong>Men faced a 70% higher risk of dying</strong></li>
              <li><strong>Women faced a 27% higher risk</strong></li>
            </ul>
          </Callout>
          <p><strong>Why does it occur? Theories on the slide:</strong></p>
          <ul className="list-disc ml-6 space-y-0.5">
            <li>The <strong>physical and mental tolls of being a caregiver</strong> may impact the grieving process</li>
            <li><strong>Grief can physiologically impact the body</strong></li>
            <li><strong>Loss of social support</strong></li>
            <li><strong>Environmental changes</strong></li>
          </ul>
          <Callout kind="tip" title="Takotsubo cardiomyopathy — “broken heart syndrome”">
            Can lead to a <strong>weakening of the heart muscle</strong>. It is <strong>more likely to occur in cases
            of sudden, traumatic death</strong> and <strong>more likely to impact women</strong>.
          </Callout>
          <Added title="The gender asymmetry is worth an essay sentence">
            Men face a much larger mortality spike (70% vs. 27%) — consistent with the Lecture 10 finding that men
            more often rely on a spouse to maintain social ties, manage health care and cook. When she dies, he loses
            his social network and health monitoring at once. Women are more likely to have independent friendships
            (the confidant effect) that buffer the loss — but women are more likely to experience takotsubo
            cardiomyopathy. Two different mechanisms, two different vulnerabilities.
          </Added>
        </>
      )
    },
    {
      id: '11h',
      title: 'Grief vs. Depression, and the Stages of Grief',
      subtitle: 'How they differ, and prolonged grief disorder',
      images: [
        { src: IMG + 'L11_s22.jpg', alt: 'Grief after spousal loss slide', caption: 'Grief vs. depression' },
        { src: IMG + 'L11_s23.jpg', alt: 'Stages of grief slide', caption: 'The five stages' }
      ],
      content: (
        <>
          <div className="grid md:grid-cols-2 gap-3 my-3">
            <div className="border-2 border-sky-300 bg-sky-50 rounded-lg p-3">
              <div className="font-bold text-sky-900">Grief</div>
              <div className="text-sm text-sky-950 mt-1">
                Grief symptoms <strong>evolve over time</strong>, with bereaved individuals <strong>gradually adapting
                to the loss</strong> (Shear, 2015) — with <strong>considerable variation</strong>.
              </div>
            </div>
            <div className="border-2 border-violet-300 bg-violet-50 rounded-lg p-3">
              <div className="font-bold text-violet-900">Depression</div>
              <div className="text-sm text-violet-950 mt-1">
                Depression rates <strong>diminished 38% in the month after the spouse's death</strong>, declining from
                <strong> 12–18 months</strong> following, to <strong>10.5% in the 2–5 years</strong> after the death
                (Kristiansen et al., 2019).
              </div>
            </div>
          </div>
          <Callout kind="danger" title="Starred on her slide">
            <strong>*Prolonged grief disorder*</strong> — grief that does not follow the adaptive trajectory.
          </Callout>
          <p className="mt-3"><strong>Stages of grief (Kübler-Ross):</strong></p>
          <div className="flex flex-wrap gap-2 my-2">
            {['Denial', 'Anger', 'Bargaining', 'Depression', 'Acceptance'].map((s, i) => (
              <div key={s} className="border-2 border-slate-300 bg-slate-50 rounded px-3 py-1.5 text-sm font-semibold text-slate-800">{i + 1}. {s}</div>
            ))}
          </div>
          <Added title="Two clarifications">
            <ul className="list-disc ml-5 space-y-1">
              <li><strong>Grief vs. depression, practically:</strong> grief tends to come in waves triggered by reminders, with self-esteem intact and the capacity for positive emotion preserved; depression is more pervasive and persistent, with worthlessness and global loss of pleasure. The DSM-5 change (block 11f) means the two can co-occur.</li>
              <li><strong>Prolonged grief disorder</strong> entered DSM-5-TR in 2022: intense yearning or preoccupation with the deceased persisting <strong>at least 12 months</strong> for adults, with significant impairment.</li>
              <li><strong>The stages are not a required sequence.</strong> Kübler-Ross derived them from dying patients (see Lecture 13), and people move through them non-linearly, skip stages, or repeat them — the same criticism made of Erikson's stages in Lecture 2.</li>
            </ul>
          </Added>
        </>
      )
    },
    {
      id: '11i',
      title: 'Elder Mistreatment & Elder Fraud',
      subtitle: 'Review-sheet item: elder scams — with the blanks filled',
      images: [
        { src: IMG + 'L11_s24.jpg', alt: 'Elder mistreatment slide', caption: 'Five types of elder abuse' },
        { src: IMG + 'L11_s26.jpg', alt: 'Elder fraud slide with blanks', caption: 'The FBI Elder Fraud Report slide — blanks filled below' }
      ],
      content: (
        <>
          <Callout kind="info" title="Elder mistreatment — the five types">
            <strong>Physical abuse · psychological abuse · financial exploitation · neglect · sexual abuse.</strong>
            <p className="mt-2">
              <strong>Older adults living in rural settings, particularly those with psychiatric diagnoses, are more
              likely to be targets of abuse.</strong>
            </p>
          </Callout>
          <p className="mt-3"><strong>Common scams listed on the slide:</strong></p>
          <div className="grid sm:grid-cols-2 gap-1.5 my-2 text-sm">
            {['Lottery scams', 'Grandparent scams', 'Romance scams', 'IRS imposter scams', 'Tech support scams', 'Securities fraud', 'Health care fraud'].map((t) => (
              <div key={t} className="border border-red-200 bg-red-50 rounded px-2 py-1 text-red-900">{t}</div>
            ))}
          </div>
          <Added title="The two blanks on her slide" source="FBI Internet Crime Complaint Center (IC3), 2023 Elder Fraud Report, released April 2024">
            <p>The slide reads: "Scams targeting individuals aged 60+ caused over $______ in losses" and "Over ______ victims aged 60+ reported this kind of crime in 2023." The answers:</p>
            <ul className="list-disc ml-5 space-y-1">
              <li><strong>Over $3.4 billion in losses</strong> — an 11% increase over 2022.</li>
              <li><strong>Over 101,000 victims</strong> aged 60+ reported — complaint volume up about 14%.</li>
              <li><strong>Average loss per victim: $33,915.</strong></li>
              <li><strong>Costliest scam type: investment fraud</strong> (over $1.2 billion). <strong>Most-reported: tech support fraud</strong> (~18,000 complaints, ~$600 million).</li>
              <li>Caveat the FBI gives: only about half of IC3 complaints include the victim's age, so the real totals are likely higher.</li>
            </ul>
          </Added>
          <Callout kind="tip" title="Why older adults are targeted — good essay material">
            <ul className="list-disc ml-5 space-y-1">
              <li><strong>Assets:</strong> retirement savings, home equity, and good credit.</li>
              <li><strong>Social isolation</strong> (Lecture 10) — romance and grandparent scams exploit loneliness and the desire to help family.</li>
              <li><strong>The positivity effect</strong> (block 11a) cuts both ways: a bias toward positive information and greater trust in others can reduce suspicion of a scammer.</li>
              <li><strong>Cognitive change</strong> — declines in executive function and financial decision-making (Lecture 6) raise vulnerability, and this is often an early sign of dementia.</li>
              <li><strong>Shame and fear of losing independence</strong> suppress reporting, since victims worry it will be used as evidence they can no longer manage their affairs — which loops back to guardianship in Lecture 5.</li>
            </ul>
          </Callout>
        </>
      )
    }
  ],

  keyReview: {
    vocab: [
      { term: 'Positivity effect', tag: 'core', def: 'Older adults shift focus to meaningful events, experiences and goals; they report high life satisfaction and emotional well-being. Positive self-perceptions of aging are associated with greater longevity.' },
      { term: 'Geropsychology', tag: 'definition', tagColor: 'sky', def: 'Psychologists providing services to older adults, their families, and social service/residential organizations — treating anxiety and depression, dementia and related lifestyle changes, grief, loss, chronic illness, end-of-life care, and adjustment to age-related stressors.' },
      { term: 'Prevalence', tag: 'numbers', tagColor: 'amber', def: '14.75% of global adults 70+ in 2023 were living with a mental health disorder.' },
      { term: 'Anxiety: adaptive vs. maladaptive', tag: 'core', def: 'Adaptive when it keeps us alive (leaving an overcrowded room with one exit); maladaptive when we stay in the survival state with no present danger and rearrange our lives to avoid specific stimuli.' },
      { term: 'Anxiety prevalence in older adulthood', tag: 'key fact', tagColor: 'red', def: 'Approximately the SAME rate as the general population. Symptoms and treatments are similar, but additional considerations are needed.' },
      { term: 'OCD in older adults', tag: 'core', def: 'Comorbid with depression; checking compulsions linked to poorer memory/memory confidence (cognitive component). Hoarding worsens across adulthood; nearly 1/4 show first signs after 40.' },
      { term: 'DSM-IV → DSM-5 bereavement', tag: 'key change', tagColor: 'red', def: 'DSM-IV excluded bereavement as a criterion for MDD; DSM-5 no longer excludes it and discusses it as possibly contributing to MDD.' },
      { term: 'Persistent depressive disorder', tag: 'DSM-5', tagColor: 'violet', def: 'Chronic major depressive disorder and dysthymic disorder merged and renamed.' },
      { term: 'Widowhood effect', tag: 'numbers', tagColor: 'red', def: 'Increased risk of dying after a spouse dies. Katsiferis et al. (2023), ~1 million people 65+: men 70% higher risk, women 27% higher risk; younger at spousal death = higher risk of dying within a year.' },
      { term: 'Takotsubo cardiomyopathy', tag: '“broken heart”', tagColor: 'red', def: 'Weakening of the heart muscle; more likely after sudden, traumatic death and more likely to impact women.' },
      { term: 'Grief vs. depression', tag: 'core', def: 'Grief symptoms evolve over time with gradual adaptation (Shear, 2015), with considerable variation. Depression rates fell 38% in the month after the death, to 10.5% in the 2–5 years after (Kristiansen et al., 2019). *Prolonged grief disorder*' },
      { term: 'Stages of grief', tag: 'Kübler-Ross', tagColor: 'green', def: 'Denial · Anger · Bargaining · Depression · Acceptance.' },
      { term: 'Five types of elder abuse', tag: 'core', def: 'Physical abuse, psychological abuse, financial exploitation, neglect, sexual abuse. Rural older adults, especially with psychiatric diagnoses, are more likely to be targets.' },
      { term: 'Elder fraud (2023)', tag: 'added', tagColor: 'violet', added: true, def: 'Over $3.4 billion in losses; over 101,000 victims aged 60+; average loss $33,915. Common scams: lottery, grandparent, romance, IRS imposter, tech support, securities fraud, health care fraud.' }
    ],
    laws: [
      { name: 'The U-shaped happiness curve', added: true, desc: 'Blanchflower & Oswald (2017): happiness is high in youth, bottoms out in the late 40s/early 50s, and rises again in later life. In 2022 data the U flattened because young-adult satisfaction collapsed.' },
      { name: 'Mental disorder risk factors', desc: 'Bereavement, reduced sense of purpose, declines in ability, ageism, social isolation and loneliness, abuse, lack of access to quality support, chronic disease, substance use. Note the physical–mental health link.' },
      { name: 'MDD risk factors in older adults', desc: 'Mobility limitations and pain; diabetes, hypertension, stroke history; sensory impairments, sleep disturbance, tooth loss; vitamin D & K deficiency; living in long-term care institutions.' },
      { name: 'Anxiety treatments', desc: 'SSRIs (Zoloft), benzodiazepines (Xanax), CBT, exposure and response prevention (ERP), stress reduction (meditation).' }
    ],
    methods: [
      { name: 'Gerontology / geriatrics / geropsychology', expand: 'Study / body / mind', desc: 'Gerontology STUDIES aging (multidisciplinary). Geriatrics is MEDICINE for aging-related disease. Geropsychology is PSYCHOLOGY services for older adults.' },
      { name: 'Widowhood numbers', expand: '70 / 27', desc: 'Men 70% higher mortality risk, women 27%. Younger at spousal death → higher risk within a year.' },
      { name: 'Why older adults are scam targets', expand: 'Assets + isolation + trust', added: true, desc: 'Savings and home equity, social isolation, the positivity effect increasing trust, executive-function decline, and shame/fear of losing independence suppressing reports.' }
    ]
  },

  questions: [
    { q: 'What is the "positivity effect" in older adulthood?', type: 'mcq', difficulty: 'E',
      choices: ['Older adults deny negative experiences', 'A shift of focus to meaningful events, experiences, and goals', 'A tendency to overestimate one’s health', 'The belief that aging has no downsides'],
      correct: 1,
      explanation: 'Older adults report high life satisfaction and emotional well-being, shifting focus to meaningful events, experiences and goals. This is socioemotional selectivity theory operating at the attentional level.' },
    { q: 'Distinguish gerontology, geriatrics, and geropsychology.', type: 'saq', difficulty: 'M',
      sampleAnswer: 'Gerontology is the multidisciplinary scientific study of aging across the human lifespan — holistic rather than purely medical, and oriented toward research and program development. Geriatrics is the branch of medicine concerned with the prevention, diagnosis and treatment of aging-related disease, practiced by physicians. Geropsychology is the branch of psychology that provides mental health services to older adults, their families, and social service and residential organizations; geropsychologists typically treat anxiety and depression, dementia and related lifestyle changes, grief, loss, chronic illness and end-of-life care, and adjustment to age-related stressors. In short: gerontology studies aging, geriatrics treats the body, and geropsychology treats the mind.',
      keyPoints: ['Gerontology = multidisciplinary STUDY of aging', 'Geriatrics = branch of MEDICINE for aging-related disease', 'Geropsychology = PSYCHOLOGY services for older adults and families', 'Names what geropsychologists treat'],
      explanation: 'This exact three-way distinction opens the final review sheet.' },
    { q: 'How does the rate of anxiety disorders in older adulthood compare with the general population?', type: 'mcq', difficulty: 'M',
      choices: ['Much higher', 'Much lower', 'Approximately the same', 'Anxiety disorders do not occur after 65'],
      correct: 2,
      explanation: 'Approximately the same. Symptoms and treatments are similar to younger adults, but additional considerations are needed for this population — for example, benzodiazepines carry higher fall and confusion risk in older adults.' },
    { q: 'What was the key change from DSM-IV to DSM-5 regarding bereavement and major depressive disorder?', type: 'mcq', difficulty: 'M',
      choices: [
        'Bereavement became a required criterion for MDD',
        'Bereavement was excluded as a criterion for the first time',
        'The bereavement exclusion was removed — bereavement is now discussed as possibly contributing to MDD',
        'Bereavement was reclassified as an anxiety disorder'],
      correct: 2,
      explanation: 'DSM-IV excluded bereavement as a criterion for MDD; DSM-5 no longer excludes it. This matters in later life because it allows a grieving widow to be diagnosed and treated rather than having her symptoms assumed to be normal — though critics worry it medicalizes normal grief.' },
    { q: 'Explain the widowhood effect, including the gender difference found by Katsiferis et al. (2023), and give two proposed explanations.', type: 'saq', difficulty: 'H',
      sampleAnswer: 'The widowhood effect is an increased risk of dying following the death of a spouse. Katsiferis and colleagues (2023) analyzed data from nearly one million people aged 65 and older and found that the younger people were when their spouse died, the more likely they were to die within a year. Men faced a 70% higher risk of dying and women a 27% higher risk.\n\nProposed explanations include the physical and mental tolls of having been a caregiver, which affect the grieving process; the physiological impact of grief on the body; loss of social support; and environmental changes. One specific mechanism is takotsubo cardiomyopathy, or "broken heart syndrome," a weakening of the heart muscle that is more likely after a sudden, traumatic death and more likely to affect women. The larger male risk likely reflects men relying more on a spouse for social connection and health management.',
      keyPoints: ['Increased risk of dying after a spouse dies', 'Men 70% higher risk; women 27%', 'Younger at spousal death → higher risk within a year', 'At least two explanations (caregiving toll, physiological grief, lost social support, environmental change)', 'Bonus: takotsubo cardiomyopathy'],
      explanation: 'Numbers and theories are all on the slides; the gender interpretation is added reasoning.' },
    { q: 'Name the five stages of grief and the five types of elder abuse.', type: 'saq', difficulty: 'M',
      sampleAnswer: 'The five stages of grief are denial, anger, bargaining, depression, and acceptance. The five types of elder abuse are physical abuse, psychological abuse, financial exploitation, neglect, and sexual abuse. Older adults living in rural settings, particularly those with psychiatric diagnoses, are more likely to be targets of abuse. It is worth noting that the grief stages are not a required sequence — people move through them non-linearly, skip stages, or revisit them.',
      keyPoints: ['Denial, anger, bargaining, depression, acceptance', 'Physical, psychological, financial exploitation, neglect, sexual', 'Bonus: rural + psychiatric diagnosis = higher risk'],
      explanation: 'Both lists are directly on the slides and are easy MC or short-answer fodder.' },
    { q: 'According to the FBI’s 2023 Elder Fraud Report, scams targeting people 60+ caused approximately how much in losses?', type: 'mcq', difficulty: 'M', added: true,
      choices: ['Over $340 million', 'Over $3.4 billion', 'Over $34 billion', 'Over $340 billion'],
      correct: 1,
      explanation: 'Over $3.4 billion in losses, with over 101,000 victims aged 60+ reporting and an average loss of $33,915. Investment fraud was costliest; tech support fraud was most reported.' },
    { q: 'Give three reasons older adults are disproportionately targeted by scams.', type: 'saq', difficulty: 'H', added: true,
      sampleAnswer: 'First, older adults often have accumulated assets — retirement savings, home equity and good credit — making them worth targeting. Second, social isolation makes romance scams and grandparent scams effective, because they exploit loneliness and the wish to help family. Third, the positivity effect and generally greater trust can reduce suspicion of a scammer, and age-related declines in executive function and financial decision-making increase vulnerability; difficulty with financial decisions is often an early sign of dementia. Finally, shame and fear of losing independence suppress reporting, since victims worry that admitting a loss will be used as evidence they can no longer manage their own affairs.',
      keyPoints: ['Assets/savings', 'Social isolation exploited by romance and grandparent scams', 'Cognitive change / executive function decline', 'Shame and fear of losing independence suppress reporting'],
      explanation: 'The scam types are on the slide; the reasons are added reasoning that connects to Lectures 5, 6 and 10.' }
  ]
};
