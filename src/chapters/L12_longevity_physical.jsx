import React from 'react';
import { Callout, Table, Card, Added } from '../components/Visual.jsx';

const IMG = 'L12/';

export default {
  id: 12,
  quiz: 6,
  lectureNo: 12,
  date: 'Mon, Oct 26 & Wed, Oct 28',
  title: 'Longevity, Health & Physical Functioning',
  subtitle: 'Lecture 12 — How we name aging, and the body changes that define later life',
  sourceNote: 'Student decks “Mental Health + Longevity” and “Longevity Day 2,” downloaded from Canvas. The first several slides repeat the grief material from Lecture 11 as animation builds.',
  addedLegend: true,

  blocks: [
    {
      id: '12a',
      title: 'What Do We Call It? The Language of Aging Well',
      subtitle: 'A terminology slide that ties the whole course together',
      images: [{ src: IMG + 'L12_s12.jpg', alt: 'AGING ______ terminology slide', caption: 'Competing labels for aging well' }],
      content: (
        <>
          <p>The slide poses <strong>"AGING ___________"</strong> and lists the competing terms in circulation:</p>
          <div className="grid sm:grid-cols-3 gap-2 my-3">
            {['Aging well', 'Anti-aging', 'Aging successfully', 'Healthy aging', 'Aging forward', 'Smart aging'].map((t) => (
              <div key={t} className="border-2 border-sky-200 bg-sky-50 rounded px-3 py-2 text-sm font-semibold text-sky-900 text-center">{t}</div>
            ))}
          </div>
          <Callout kind="danger" title="The one that does not belong">
            <strong>"Anti-aging"</strong> is the odd one out, and you already know why from Lecture 3: the ASA
            Age-Friendly Communication Guide says <em>"Don't use. Aging is something we all do and we need not be
            ashamed of it. It can imply that there is nothing good about aging."</em> Allure magazine dropped the term
            in 2017. Every other label frames aging as something to do <em>well</em>; "anti-aging" frames it as
            something to <em>fight</em>.
          </Callout>
          <Added title="Why the labels differ — a real debate in gerontology">
            <ul className="list-disc ml-5 space-y-1">
              <li><strong>"Successful aging"</strong> (Rowe &amp; Kahn) classically meant avoiding disease and disability, maintaining high cognitive and physical function, and staying engaged with life. The critique: it makes anyone with a chronic illness or disability an "unsuccessful" ager — the same ableism the ASA guide warns about ("framing successful aging as absence of disability").</li>
              <li><strong>"Healthy aging"</strong> is the WHO's term, defined as developing and maintaining the <em>functional ability</em> that enables well-being — a better fit because it is about function in context rather than absence of disease, and it connects to <strong>functional age</strong> from Lecture 1.</li>
              <li><strong>"Optimal aging"</strong> from Lecture 1 — people become better with age in certain functions — is the strengths-based version.</li>
            </ul>
            <p>
              The two debrief slides that follow reference the podcast episodes assigned for this unit: <em>Ethics Talk:
              Lessons From Disability Ethics About Ageism</em>, and <em>Aging Forward</em>, a Mayo Clinic podcast on
              the science behind healthy aging and longevity.
            </p>
          </Added>
        </>
      )
    },
    {
      id: '12b',
      title: 'Body Composition: Weight & Height',
      subtitle: 'Both follow an inverted-U across the lifespan',
      images: [
        { src: IMG + 'L12_s18.jpg', alt: 'Weight changes BMI charts by sex and race', caption: 'BMI by age, women and men, by racial/ethnic group' },
        { src: IMG + 'L12_s19.jpg', alt: 'Height changes slide', caption: 'Height changes with age' }
      ],
      content: (
        <>
          <Added title="Reading the weight chart (the slide is the figure alone)">
            <p>
              BMI is plotted against age from about 10 to 100+ for <strong>women</strong> and <strong>men</strong>,
              split by White, Black, Hispanic and Other. Every curve is an <strong>inverted U</strong>: BMI rises
              through early and middle adulthood, <strong>peaks around the late 40s to 50s</strong>, then
              <strong> declines steadily into very old age</strong>, converging near 20–22 by the 90s–100s.
            </p>
            <p>
              Among women the curves separate more by group — <strong>Black women peak highest (~31.5)</strong>,
              followed by Hispanic women (~30), with White and Other women near 28. Among men the curves are tighter,
              peaking around 28.5–29.5.
            </p>
            <p>
              <strong>Why the late-life decline matters clinically:</strong> weight loss in old age is often
              <em> not</em> a good sign. It reflects loss of muscle mass (<strong>sarcopenia</strong>), reduced appetite,
              dental problems, medication effects, or illness — and unintentional weight loss is a frailty marker and a
              mortality predictor. This is why the <strong>Home Care for the Elderly</strong> subsidy change in
              CS/HB 1121 (Lecture 5) covering <em>food and nutritional supplements</em> matters.
            </p>
            <p>
              <strong>Height</strong> declines with age — roughly 1–2 cm per decade after 40, accelerating later —
              because intervertebral discs compress and lose water, vertebrae lose bone density
              (<strong>osteoporosis</strong>, which can cause compression fractures), and posture becomes more
              <strong> kyphotic</strong> (a forward curve of the upper spine). Because height falls while weight falls
              more slowly at first, BMI can look stable even as body composition worsens.
            </p>
          </Added>
        </>
      )
    },
    {
      id: '12c',
      title: 'Hormone Changes: Menopause, Andropause & HRT',
      subtitle: 'Definitions and numbers to memorize',
      images: [
        { src: IMG + 'L12_s21.jpg', alt: 'Menopause slide', caption: 'Perimenopause and menopause' },
        { src: IMG + 'L12_s22.jpg', alt: 'Andropause slide', caption: '“Male menopause” — but not the biological equivalent' },
        { src: IMG + 'L12_s23.jpg', alt: 'Hormone replacement therapy slide', caption: 'HRT benefits and risks' }
      ],
      content: (
        <>
          <div className="grid md:grid-cols-2 gap-3 my-3">
            <div className="border-2 border-rose-300 bg-rose-50 rounded-lg p-3">
              <div className="font-bold text-rose-900">Menopause</div>
              <div className="text-sm text-rose-950 mt-1">
                <strong>Perimenopause precedes menopause and lasts 3–5 years.</strong> Menopause is the point in a
                woman's life when <strong>menstruation stops permanently</strong> — <strong>around age 50</strong>, and
                <strong> earlier if malnourished or a regular smoker.</strong>
              </div>
            </div>
            <div className="border-2 border-sky-300 bg-sky-50 rounded-lg p-3">
              <div className="font-bold text-sky-900">Andropause</div>
              <div className="text-sm text-sky-950 mt-1">
                Called <strong>"male menopause" but it is NOT the biological equivalent.</strong> It is a
                <strong> gradual decline in testosterone</strong> in aging men — about <strong>1% per year after age
                40</strong>.
              </div>
            </div>
          </div>
          <Callout kind="warn" title="Why they are not equivalent — likely exam point">
            Menopause is a <strong>discrete event</strong> (menstruation stops permanently, fertility ends, over a
            relatively compressed window). Andropause is a <strong>slow, partial, continuous decline</strong> — about
            1% a year — with no defined endpoint and no loss of fertility. Calling it "male menopause" overstates the
            parallel, which is exactly why the slide flags it.
          </Callout>
          <Card title="Hormone Replacement Therapy (HRT)">
            <p className="text-sm">Restores declining hormone levels (estrogen, progesterone, or testosterone).</p>
            <div className="grid md:grid-cols-2 gap-3 mt-2">
              <div className="border border-emerald-300 bg-emerald-50 rounded p-2 text-sm text-emerald-900">
                <strong>Benefits:</strong> when started early, it reduces bone loss, lowers fracture risk, and may improve heart and cognitive health.
              </div>
              <div className="border border-red-300 bg-red-50 rounded p-2 text-sm text-red-900">
                <strong>Risks:</strong> long-term combined HRT may slightly increase the risk of breast cancer, stroke, and blood clots.
              </div>
            </div>
          </Card>
          <Callout kind="tip" title="Note the words “when started early”">
            That phrase is doing real work — it refers to the <em>timing hypothesis</em>, the idea that HRT's
            risk–benefit balance is far more favorable when begun near menopause than when started many years later.
            HRT also reappears in Lecture 10 as a treatment option for erectile dysfunction in some men.
          </Callout>
        </>
      )
    },
    {
      id: '12d',
      title: 'Sleep Changes',
      subtitle: 'Need stays the same; architecture changes',
      images: [{ src: IMG + 'L12_s24.jpg', alt: 'Sleep changes slide', caption: 'Sleep in older adulthood' }],
      content: (
        <>
          <Callout kind="danger" title="The misconception this slide kills">
            <strong>Most adults, INCLUDING older adults, need 7–9 hours of sleep a night.</strong> Older adults do not
            need less sleep — they get less, and worse, sleep.
          </Callout>
          <p>What changes, per the slide — older adults:</p>
          <ul className="list-disc ml-6 space-y-0.5">
            <li><strong>Take longer to fall asleep</strong></li>
            <li><strong>Awake more often</strong></li>
            <li><strong>Lie in bed longer before getting up</strong></li>
            <li>Have sleep that is <strong>shallower, more fragmented, and less efficient</strong></li>
          </ul>
          <Callout kind="tip" title="The EEG finding">
            EEG studies have documented a <strong>decrease in both Stage 4 and REM sleep</strong> in older adulthood
            (<strong>Kamel &amp; Gammack, 2006</strong>).
          </Callout>
          <Added title="Why this connects to three other lectures">
            <ul className="list-disc ml-5 space-y-1">
              <li><strong>Lecture 7 (dementia):</strong> Stage 4 is deep slow-wave sleep, when the glymphatic system clears metabolic waste including beta-amyloid. Less deep sleep means less clearance — the mechanism behind her handwritten "Protective: sleep" note and why poor sleep is a dementia risk factor.</li>
              <li><strong>Lecture 11 (mental health):</strong> sleep disturbance is listed as a depression risk factor in older adults (Rouxel et al., 2017).</li>
              <li><strong>Lecture 6 (cognition):</strong> sleep consolidates episodic memory — the memory type that declines with age.</li>
              <li><strong>Sleep efficiency</strong> = time actually asleep ÷ time in bed. Lying in bed longer while sleeping less is exactly what lowers it.</li>
            </ul>
          </Added>
        </>
      )
    },
    {
      id: '12e',
      title: 'Vision Changes',
      subtitle: 'Three conditions — know which part of the eye each affects',
      images: [{ src: IMG + 'L12_s25.jpg', alt: 'Vision changes slide', caption: 'Cataract, glaucoma, ARMD' }],
      content: (
        <>
          <p>
            <strong>About 50% of adults over the age of [65] report experiencing some form of visual impairment.</strong>
            <span className="text-xs text-slate-500"> (The slide's sentence is missing its age — "over the age of report" — most likely 65.)</span>
          </p>
          <Table
            headers={['Condition', 'Definition (slide)', 'What is lost']}
            rows={[
              [<strong key="a">Cataract</strong>, 'A clouding or opacity in the LENS', 'Clouded, blurred vision and glare — highly treatable with surgery'],
              [<strong key="b">Glaucoma</strong>, 'A group of conditions causing a loss of PERIPHERAL vision', 'Side vision first — "tunnel vision"; usually painless and irreversible'],
              [<strong key="c">Age-related macular degeneration (ARMD)</strong>, 'Irreversible damage to the MACULA, responsible for sharp, detailed vision', 'CENTRAL vision — reading and faces']
            ]}
          />
          <Callout kind="tip" title="The one-line discriminator">
            <strong>Cataract = cloudy lens</strong> (fixable). <strong>Glaucoma = loses the OUTSIDE</strong>
            (peripheral). <strong>ARMD = loses the MIDDLE</strong> (central, irreversible).
          </Callout>
          <Callout kind="info" title="Cross-reference worth remembering">
            <strong>Cataract surgery appears as a PROTECTIVE factor against dementia in Lecture 7.</strong> Restoring
            vision restores cognitive and social stimulation — the same logic that makes sensory loss a risk factor.
          </Callout>
        </>
      )
    },
    {
      id: '12f',
      title: 'Hearing Changes',
      subtitle: 'Presbycusis, tinnitus, and how to communicate',
      images: [{ src: IMG + 'L12_s26.jpg', alt: 'Hearing changes slide', caption: 'Presbycusis and tinnitus' }],
      content: (
        <>
          <Table
            headers={['Term', 'Definition (slide)']}
            rows={[
              [<strong key="a">Presbycusis</strong>, <span key="a2"><strong>Age-related hearing loss</strong> — a degenerative change in the <strong>cochlea or auditory nerve</strong>, producing an <strong>inability to hear high-pitched sounds</strong>.</span>],
              [<strong key="b">Tinnitus</strong>, <span key="b2">When an individual <strong>perceives sounds in the head when there is no external source</strong>.</span>]
            ]}
          />
          <Callout kind="danger" title="Her practical guidance — a likely short-answer item">
            How to engage with someone suffering from hearing loss:
            <ul className="list-disc ml-5 mt-1">
              <li><strong>Enunciate carefully rather than trying to talk louder</strong></li>
              <li><strong>Look straight at the person</strong></li>
              <li><strong>Provide additional cues when speaking</strong></li>
            </ul>
          </Callout>
          <Added title="Why “don’t just talk louder” is the right advice">
            Presbycusis takes out <strong>high frequencies first</strong> — which is where consonants live (s, f, th,
            k, t). Vowels are low-frequency and stay audible, so speech sounds <em>present but mushy</em>: the person
            hears you, they just cannot distinguish words. Shouting raises volume without restoring the consonants,
            and distorts your face and tone. Enunciating, facing the person (so they get lip and expression cues) and
            adding context actually restores information.
            <p className="mt-1">
              This also explains why <strong>hearing loss is a dementia risk factor</strong> (Lecture 7) and why
              <strong> speaking louder to older adults is a form of elderspeak</strong> — infantilizing communication
              flagged as ageism in Lecture 3. And recall from Lecture 6 that hearing impairment can depress MMSE
              scores in someone who is not cognitively impaired at all.
            </p>
          </Added>
        </>
      )
    },
    {
      id: '12g',
      title: 'The Two Media Debriefs',
      subtitle: 'Two slides she put up purely to frame class discussion',
      images: [
        { src: IMG + 'L12_s13.jpg', alt: 'Debrief slide — Ethics Talk podcast', caption: 'Debrief 1' },
        { src: IMG + 'L12_s14.jpg', alt: 'Debrief slide — Aging Forward podcast', caption: 'Debrief 2' }
      ],
      content: (
        <>
          <p className="text-sm">
            Two slides in this stretch of the deck carry only the word <strong>DEBRIEF</strong> and the name of a
            listening assignment. They are here so nothing on her slides is missing, and because the terminology
            slide above came from the same run of slides.
          </p>
          <Table
            headers={['Slide', 'What it names']}
            rows={[
              [<strong key="a">Debrief 1</strong>, <span key="a2">Episode: <em>Ethics Talk: Lessons From Disability Ethics About Ageism</em></span>],
              [<strong key="b">Debrief 2</strong>, <span key="b2"><em>“Aging Forward,”</em> a podcast for Mayo Clinic about the science behind healthy aging and longevity</span>]
            ]}
          />
          <Added title="Why each one was assigned, in the logic of this course">
            <strong>Lessons from disability ethics about ageism.</strong> Disability ethics distinguishes
            <em> impairment</em> (a body difference) from <em>disability</em> (the disadvantage a world built for
            other bodies imposes on it). Applied to aging, that reframes later-life limitation as something produced
            partly by design and policy rather than purely by the body — which is the same move the course makes when
            it treats age-friendly communities, universal design and language guidance as interventions. It also
            supplies the standard objection to “successful aging” framing: if aging well is defined as staying free
            of disease and disability, then everyone who becomes disabled has by definition failed.
            <p className="mt-1">
              <strong>“Aging Forward.”</strong> The title is itself one of the terms on the terminology slide above —
              a deliberate alternative to <strong>“anti-aging,”</strong> the phrase the field rejects because it
              frames aging itself as the enemy. Pairing them is the point: one episode critiques how we talk about
              aging bodies, the other models the vocabulary the course prefers.
            </p>
          </Added>
        </>
      )
    }
  ],

  keyReview: {
    vocab: [
      { term: 'Perimenopause', tag: 'core', def: 'Precedes menopause and lasts 3–5 years.' },
      { term: 'Menopause', tag: 'core', def: 'The point when menstruation stops permanently; around age 50, earlier if malnourished or a regular smoker.' },
      { term: 'Andropause', tag: 'core', def: '“Male menopause” but NOT the biological equivalent — a gradual decline in testosterone of about 1% per year after age 40.' },
      { term: 'HRT', tag: 'treatment', tagColor: 'sky', def: 'Restores declining hormones. Benefits (started early): reduced bone loss, lower fracture risk, possible heart and cognitive benefit. Risks: long-term combined HRT may slightly raise breast cancer, stroke and blood clot risk.' },
      { term: 'Sleep need', tag: 'key fact', tagColor: 'red', def: 'Most adults INCLUDING older adults need 7–9 hours. Older adults take longer to fall asleep, wake more often, lie in bed longer, and have shallower, more fragmented, less efficient sleep. EEG: decreased Stage 4 and REM (Kamel & Gammack, 2006).' },
      { term: 'Cataract', tag: 'vision', tagColor: 'amber', def: 'A clouding or opacity in the LENS.' },
      { term: 'Glaucoma', tag: 'vision', tagColor: 'amber', def: 'A group of conditions causing loss of PERIPHERAL vision.' },
      { term: 'ARMD', tag: 'vision', tagColor: 'amber', def: 'Age-related macular degeneration — irreversible damage to the macula, responsible for sharp, detailed (CENTRAL) vision.' },
      { term: 'Presbycusis', tag: 'hearing', tagColor: 'green', def: 'Age-related hearing loss; degenerative change in the cochlea or auditory nerve; inability to hear high-pitched sounds.' },
      { term: 'Tinnitus', tag: 'hearing', tagColor: 'green', def: 'Perceiving sounds in the head when there is no external source.' },
      { term: 'Aging terminology', tag: 'core', def: 'Aging well · anti-aging · aging successfully · healthy aging · aging forward · smart aging. "Anti-aging" is the one the field rejects (ASA guide, Lecture 3).' }
    ],
    laws: [
      { name: 'Communicating with hearing loss', desc: 'Enunciate carefully rather than trying to talk louder; look straight at the person; provide additional cues when speaking.' },
      { name: 'Weight and height trajectories', added: true, desc: 'BMI follows an inverted U — rising to a peak in the late 40s–50s, then declining into very old age. Late-life weight loss often signals sarcopenia, poor appetite or illness. Height declines ~1–2 cm/decade after 40 from disc compression, osteoporosis and kyphosis.' }
    ],
    methods: [
      { name: 'The three eye conditions', expand: 'Lens / outside / middle', desc: 'Cataract = cloudy LENS (treatable). Glaucoma = loses PERIPHERAL (outside). ARMD = loses CENTRAL (middle), irreversible.' },
      { name: 'Menopause vs. andropause', expand: 'Event vs. slope', desc: 'Menopause is a discrete event ending menstruation and fertility around 50. Andropause is a gradual ~1%/year testosterone decline after 40 with no endpoint — not the biological equivalent.' },
      { name: 'Sleep connects three lectures', expand: 'Amyloid, depression, memory', added: true, desc: 'Less Stage 4 → less glymphatic amyloid clearance (dementia risk, L7). Sleep disturbance is an MDD risk factor (L11). Sleep consolidates episodic memory (L6).' }
    ]
  },

  questions: [
    { q: 'How much sleep do older adults need?', type: 'mcq', difficulty: 'E',
      choices: ['4–5 hours — less than younger adults', '7–9 hours — the same as other adults', '10–12 hours', 'It varies too much to say'],
      correct: 1,
      explanation: 'Most adults, including older adults, need 7–9 hours. They do not need less sleep; they get less and worse sleep — longer to fall asleep, more awakenings, shallower and less efficient, with decreased Stage 4 and REM.' },
    { q: 'Andropause differs from menopause in that it is:', type: 'mcq', difficulty: 'M',
      choices: [
        'A sudden cessation of testosterone production',
        'A gradual decline in testosterone of about 1% per year after age 40 — not the biological equivalent of menopause',
        'Identical to menopause in males',
        'Only experienced by men over 80'],
      correct: 1,
      explanation: 'The slide explicitly says it is called "male menopause" but is NOT the biological equivalent. Menopause is a discrete event; andropause is a slow continuous decline of about 1% per year after 40.' },
    { q: 'An older adult reports losing side vision gradually and painlessly. Which condition fits?', type: 'mcq', difficulty: 'M',
      choices: ['Cataract', 'Glaucoma', 'ARMD', 'Presbycusis'],
      correct: 1,
      explanation: 'Glaucoma causes loss of PERIPHERAL vision. A cataract is a clouding of the lens; ARMD damages the macula and takes CENTRAL vision; presbycusis is hearing, not vision.' },
    { q: 'Define presbycusis and explain why "just talk louder" is poor advice.', type: 'saq', difficulty: 'H',
      sampleAnswer: 'Presbycusis is age-related hearing loss caused by degenerative change in the cochlea or auditory nerve, producing an inability to hear high-pitched sounds. Talking louder is poor advice because the loss is frequency-specific rather than volume-specific: high frequencies carry consonant sounds such as s, f, th, k and t, while low-frequency vowels remain audible. Speech therefore sounds present but unclear, and raising volume does not restore the missing consonants — it only distorts the speaker’s face and tone. Instead, the slide advises enunciating carefully rather than talking louder, looking straight at the person so they can use lip and facial cues, and providing additional cues when speaking. Shouting is also a form of elderspeak, the infantilizing communication identified as ageism.',
      keyPoints: ['Age-related hearing loss; cochlea or auditory nerve', 'Inability to hear high-pitched sounds', 'Enunciate rather than talk louder; face the person; give extra cues', 'Bonus: consonants are high-frequency; shouting is elderspeak'],
      explanation: 'The definition and the three communication tips are on the slide; the frequency explanation is added.' },
    { q: 'Which term for aging well does the field actively reject, and why?', type: 'mcq', difficulty: 'M',
      choices: ['Healthy aging — too vague', 'Anti-aging — it implies there is nothing good about aging and that aging is something to be ashamed of', 'Aging forward — too commercial', 'Smart aging — it implies others are unintelligent'],
      correct: 1,
      explanation: 'Per the ASA Age-Friendly Communication Guide (Lecture 3): "Don’t use. Aging is something we all do and we need not be ashamed of it." Allure dropped the term in 2017, and "anti-aging" is a multi-billion-dollar industry.' },
    { q: 'BMI follows what trajectory across the lifespan, and why is late-life weight loss clinically concerning?', type: 'saq', difficulty: 'H', added: true,
      sampleAnswer: 'BMI follows an inverted-U trajectory: it rises through early and middle adulthood, peaks around the late 40s to 50s, and then declines steadily into very old age, with all racial and ethnic groups converging at low values by the 90s and 100s. Late-life weight loss is concerning because it usually is not intentional or healthy — it reflects loss of muscle mass known as sarcopenia, reduced appetite, dental problems, medication side effects, or underlying illness. Unintentional weight loss is a marker of frailty and a predictor of mortality, which is part of why Florida’s Home Care for the Elderly program was expanded under CS/HB 1121 to cover food and nutritional supplements.',
      keyPoints: ['Inverted U — rises, peaks late 40s–50s, declines into old age', 'Late-life loss reflects sarcopenia, appetite, illness, medications', 'It is a frailty and mortality marker, not a health gain'],
      explanation: 'The slide is the chart alone; the interpretation is added context.' }
  ]
};
