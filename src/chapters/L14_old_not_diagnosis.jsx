import React from 'react';
import { Callout, Table, Card, Added } from '../components/Visual.jsx';

const IMG = 'L14/';

export default {
  id: 14,
  quiz: 'final',
  lectureNo: 14,
  date: 'Guest lecture · uploaded to Canvas',
  title: '“Old Is Not a Diagnosis”',
  subtitle: 'Lecture 14 — Guest lecture (Dr. Stacey Dunn): therapeutic work with older adults, suicide risk, and why views of aging shape health',
  sourceNote: 'Guest lecture deck “Old Is Not a Diagnosis” (Dr. Stacey Dunn), downloaded from Canvas. The review sheet names this lecture’s suicide-risk and positive-perception findings directly.',
  addedLegend: true,

  blocks: [
    {
      id: '14a',
      title: 'What Brings Older Adults to Therapy',
      subtitle: 'Five presenting concerns — and the one that gets missed',
      images: [
        { src: IMG + 'L14_s03.jpg', alt: 'What brings older adults to therapy?', caption: 'Opening question to the class' },
        { src: IMG + 'L14_s04.jpg', alt: 'What they bring to therapy slide', caption: 'WHO (2025); Fiske et al. (2009)' }
      ],
      content: (
        <>
          <Table
            headers={['Presenting concern', 'What it looks like']}
            rows={[
              [<strong key="a">Depression</strong>, <span key="a2"><strong>Often missed: dismissed as "just getting old"</strong></span>],
              ['Anxiety', 'Health, falls, money, being a burden'],
              ['Grief & loss', 'Spouse, friends, role, home, independence'],
              ['Loneliness', 'Shrinking social worlds'],
              ['Illness & caregiving', 'Pain, new diagnoses, caring for a spouse']
            ]}
          />
          <Callout kind="danger" title="The title of the lecture is the thesis">
            <strong>"Old is not a diagnosis."</strong> Depression in older adults is <em>often missed because it is
            dismissed as "just getting old."</em> Treating a treatable disorder as an inevitable feature of aging is
            ageism operating inside clinical care — which is exactly what the Lecture 3 material predicts.
          </Callout>
          <Callout kind="tip" title="Notice the overlap with everything else you have studied">
            Anxiety about <strong>being a burden</strong> reappears in block 14e as a suicide risk factor. Grief and
            loss of <strong>spouse, role, home, independence</strong> is Lecture 11's widowhood material plus
            Lecture 9's identity-through-change. <strong>Shrinking social worlds</strong> is Lecture 10. These are the
            same phenomena seen from the therapy room.
          </Callout>
        </>
      )
    },
    {
      id: '14b',
      title: 'Suicide Risk in Older Adults',
      subtitle: 'Review-sheet item: who has the highest suicide risk in the U.S.?',
      images: [{ src: IMG + 'L14_s05.jpg', alt: 'Suicide risk slide — 75+', caption: 'CDC/NCHS data, 2021–22' }],
      content: (
        <>
          <Callout kind="danger" title="THE answer the review sheet is asking for">
            <strong>Men 75 and older have the highest suicide rate of any age group in the U.S.</strong>
            <div className="text-xs mt-1">Source on the slide: CDC/NCHS data, 2021–22, as summarized in Health Affairs Forefront (Brookings)</div>
          </Callout>
          <Callout kind="warn" title="The second half of the slide">
            <strong>Many older adults never get treatment: stigma, ageism, cost, access.</strong>
          </Callout>
          <Added title="Why this group, specifically">
            <ul className="list-disc ml-5 space-y-1">
              <li><strong>Higher lethality.</strong> Older adults make fewer attempts per death — attempts are more often planned, use more lethal means (firearms predominate in this group), and are less likely to be discovered in time, especially for someone living alone.</li>
              <li><strong>The accumulating losses</strong> from block 14a — spouse, health, role, independence, autonomy — arrive together in later life.</li>
              <li><strong>Perceived burdensomeness</strong> (block 14e) is a central driver.</li>
              <li><strong>Missed detection:</strong> depression dismissed as normal aging means the condition most associated with suicide often goes untreated. Many older adults who die by suicide saw a primary care provider within weeks.</li>
              <li><strong>Converging risk markers</strong> — the hospice deck in Lecture 13 lists the same profile: <em>age 75+, White, male, veteran, living alone, rural, firearm readily available.</em></li>
            </ul>
            <p className="text-xs text-slate-600">
              If this comes up in an essay, note that the finding is about <strong>rate</strong>, not number of deaths,
              and that it runs directly against the stereotype that later life is uniformly contented.
            </p>
          </Added>
        </>
      )
    },
    {
      id: '14c',
      title: 'Views of Aging Shape Health',
      subtitle: 'Review-sheet item: the importance of a positive perception of aging',
      images: [
        { src: IMG + 'L14_s06.jpg', alt: 'Views of aging shape health — 7.5 years', caption: 'Levy, Slade, Kunkel & Kasl (2002)' },
        { src: IMG + 'L14_s07.jpg', alt: 'Ageism is a global health risk — 95.5%', caption: 'Chang et al. (2020), PLOS ONE' }
      ],
      content: (
        <>
          <Callout kind="danger" title="The headline finding — memorize the number and the citation">
            <strong>People with more positive views of aging lived 7.5 years longer.</strong>
            <ul className="list-disc ml-5 mt-1">
              <li><strong>660 adults followed for 23 years.</strong></li>
              <li>The gap <strong>held after accounting for age, sex, socioeconomic status, loneliness, and health.</strong></li>
            </ul>
            <div className="text-xs mt-1">Levy, Slade, Kunkel &amp; Kasl (2002), <em>Journal of Personality and Social Psychology</em></div>
          </Callout>
          <Callout kind="danger" title="And ageism as a health risk">
            <strong>95.5% of 422 studies linked ageism to worse health.</strong> More than <strong>7 million
            people, 45 countries, 11 health domains.</strong> The slide adds: <strong>"That includes ageism in the
            therapy room."</strong>
            <div className="text-xs mt-1">Chang et al. (2020), <em>PLOS ONE</em></div>
          </Callout>
          <Callout kind="tip" title="Why the control variables matter">
            The 7.5-year gap <strong>survived controls for health, SES, loneliness, age and sex</strong> — so it is
            not simply that healthier or wealthier people feel better about aging. That is what makes the finding
            strong enough to build an essay on: how you <em>think</em> about aging appears to independently predict
            how long you live.
          </Callout>
          <Added title="Proposed mechanisms — useful for an essay">
            <ul className="list-disc ml-5 space-y-1">
              <li><strong>Behavioral:</strong> people who expect a good old age invest in it — exercise, diet, medication adherence, preventive care. People who believe decline is inevitable see little point.</li>
              <li><strong>Psychological:</strong> positive expectations support the will to live, resilience under stress, and recovery after illness or disability.</li>
              <li><strong>Physiological:</strong> negative age stereotypes have been linked to greater cardiovascular stress responses; chronic stress reactivity damages the cardiovascular system over decades.</li>
              <li><strong>Stereotype embodiment:</strong> Levy's broader theory — age stereotypes absorbed across a lifetime become self-relevant in later life and operate largely unconsciously, shaping memory performance, gait, handwriting and health behavior.</li>
            </ul>
            <p>
              <strong>Why this is the course's most important single finding:</strong> it makes ageism (Lecture 3) a
              <em> health exposure</em>, not just a social harm. The ASA guide's language rules, the Disrupt Aging
              imagery, and "anti-aging" marketing all shape the self-perceptions that this study ties to 7.5 years of
              life.
            </p>
          </Added>
        </>
      )
    },
    {
      id: '14d',
      title: 'Therapy Works at Any Age: The Toolkit',
      subtitle: 'Four approaches and how each is adapted for older adults',
      images: [
        { src: IMG + 'L14_s11.jpg', alt: 'Therapy works at any age — life review effect sizes', caption: 'Cuijpers et al. (2014), 44 studies' },
        { src: IMG + 'L14_s13.jpg', alt: 'Toolkit and adaptations table', caption: 'Four approaches, adapted' }
      ],
      content: (
        <>
          <Callout kind="info" title="The evidence claim">
            <strong>Therapy works at any age.</strong> <strong>Life review</strong> is a promising, well-studied
            approach for <strong>late-life depression</strong> — effect size (g) vs. control across
            <strong> 44 studies</strong> (Cuijpers et al., 2014).
          </Callout>
          <Table
            headers={['Approach', 'Core idea', 'With older adults']}
            rows={[
              [<strong key="a">CBT &amp; activation</strong>, 'Link thoughts, actions and mood; rebuild rewarding activity', <span key="a2">Slower pace, repetition, written summaries; <strong>treat real losses as real</strong></span>],
              [<strong key="b">Problem-solving therapy</strong>, 'Define the problem, brainstorm, pick a step, test it', 'Concrete and structured; fits disability or mild cognitive change'],
              [<strong key="c">Life review</strong>, 'Revisit the life story; integrate pride and regret', 'Draws on a long life as a strength; builds meaning'],
              [<strong key="d">Interpersonal therapy</strong>, 'Grief, role transitions, disputes, isolation', 'Fits widowhood, retirement, and caregiving']
            ]}
          />
          <Callout kind="tip" title="Two phrases worth quoting">
            <strong>"Treat real losses as real."</strong> Standard CBT challenges distorted thinking — but if an older
            adult says "my friends are dying and I can't drive anymore," that is accurate, not a cognitive
            distortion. The adaptation is to validate the loss and work on response rather than dispute the belief.
            <p className="mt-1">
              And: <strong>"Best paired with the medical team: medication, hearing, sleep, pain."</strong> Fixing
              hearing or pain may do more for mood than talk therapy alone — the biopsychosocial model again.
            </p>
          </Callout>
          <Added title="Life review connects straight to Lectures 2 and 9">
            Life review is essentially <strong>McAdams' life-story model</strong> (Lecture 2) turned into a treatment,
            and it operationalizes <strong>Erikson's Ego Integrity vs. Despair</strong> — reviewing one's life and
            integrating pride and regret into a coherent, acceptable whole is precisely the task of that final stage.
            It also matches Lecture 9's wisdom material: wisdom comes from <em>reflecting on</em> experience, and life
            review is structured reflection. This is why a long life is a <strong>strength</strong> in therapy rather
            than an obstacle.
          </Added>
        </>
      )
    },
    {
      id: '14e',
      title: '“I Don’t Want to Be a Burden”',
      subtitle: 'Perceived burdensomeness as a suicide risk factor',
      images: [{ src: IMG + 'L14_s16.jpg', alt: 'I don’t want to be a burden slide', caption: 'Van Orden et al. (2010); Cukrowicz et al. (2011)' }],
      content: (
        <>
          <Callout kind="danger" title="From the slide">
            <strong>Perceived burdensomeness is a key risk factor for suicidal thinking in older adults.</strong>
            <p className="mt-2 italic">"So, they take care of us. We let them."</p>
            <div className="text-xs mt-1">Van Orden et al. (2010); Cukrowicz et al. (2011)</div>
          </Callout>
          <Callout kind="tip" title="Unpacking her closing line">
            "They take care of us. We let them" is a clinical instruction: <strong>letting an older adult contribute
            is a suicide-prevention intervention.</strong> If the belief that drives risk is "I am only a cost to
            others," then accepting their help, advice and care directly contradicts it. This connects to
            <strong> Erikson's generativity</strong> (Lecture 2) — contributing to others and to younger generations —
            and to <strong>Hill &amp; Turiano (2014)</strong> on the next slide, where purpose in life predicted a
            longer life at every age.
          </Callout>
          <Added title="Where perceived burdensomeness comes from">
            It is one of three components of the <strong>interpersonal theory of suicide</strong> (Van Orden et al.,
            2010): <strong>perceived burdensomeness</strong> ("my death is worth more than my life to those I care
            about"), <strong>thwarted belongingness</strong> (social isolation and loneliness), and
            <strong> acquired capability</strong> for lethal self-harm. All three concentrate in later life — which
            is one explanation for the pattern in block 14b. Note that the burdensomeness belief is also what makes
            an older adult <em>hide</em> a scam loss (Lecture 11) or refuse to ask for help.
          </Added>
        </>
      )
    },
    {
      id: '14f',
      title: 'Well-Being Rises, and Needs Do Not Retire',
      subtitle: 'The closing evidence and the practical stance',
      images: [
        { src: IMG + 'L14_s17.jpg', alt: 'Well-being often rises with age', caption: 'Carstensen et al. (2011)' },
        { src: IMG + 'L14_s18.jpg', alt: 'We may retire but our needs don’t', caption: 'Lindau et al. (2007); Hill & Turiano (2014); Brown et al. (2019)' }
      ],
      content: (
        <>
          <Callout kind="info" title="Well-being often rises with age">
            Emotional experience becomes <strong>more positive, more stable, and more complex.</strong>
            <strong> Why? When time feels limited, people shift toward what matters most</strong> — that is
            <strong> socioemotional selectivity theory</strong> stated almost verbatim.
            <div className="text-xs mt-1">Experience sampling over 10 years, early to very late adulthood — Carstensen et al. (2011)</div>
          </Callout>
          <Card title="“We may retire but our needs don’t” — Intimacy · Fun · Purpose · Relevance">
            <ul className="list-disc ml-5 space-y-1 text-sm">
              <li><strong>Most adults 57–85 say sexuality is an important part of life</strong> (Lindau et al., 2007) — matches Lecture 10's ~40% of adults 65–80 being sexually active.</li>
              <li><strong>Purpose in life predicted a longer life at every age</strong> (Hill &amp; Turiano, 2014).</li>
              <li><strong>Within 10 years of a gray divorce, 22% of women and 37% of men repartner</strong> (Brown et al., 2019) — the sequel to Lecture 10's gray divorce material.</li>
            </ul>
          </Card>
          <Callout kind="tip" title="Her practical stance — “meet them where they are”">
            <strong>A flexible frame:</strong> accept "hon" and small gifts — <em>rigidity can hurt more than it
            protects.</em> <strong>Humor and respect:</strong> humor is the best bridge; follow their lead.
            <strong> The whole person:</strong> be curious about <em>who they were</em>, not just who they are now.
            <strong> Practical changes:</strong> seating, hearing, home or hospital visits, shorter sessions.
            <p className="mt-2">
              Closing line of the lecture: <strong>"See the person. Treat the problem. Protect the hope."</strong>
            </p>
          </Callout>
          <Added title="Why “be curious about who they were” is the anti-ageism move">
            An older adult in a clinical setting is usually met as a list of diagnoses and deficits. Asking who they
            were — their work, their marriage, what they built — restores the person behind the patient. It is the
            same correction the ASA guide makes about language and the Disrupt Aging Collection makes about imagery
            (Lecture 3), and the same insight behind McAdams' life story (Lecture 2). It also has a practical payoff:
            the gray-divorce repartnering and sexuality findings on this slide only surface if a clinician is willing
            to ask about them.
          </Added>
        </>
      )
    },
    {
      id: '14g',
      title: 'The Three In-Class Exercises',
      subtitle: '“One word,” “What Remains,” and the case study — what each was designed to show',
      images: [
        { src: IMG + 'L14_s02.jpg', alt: 'One word exercise slide', caption: 'Opening exercise' },
        { src: IMG + 'L14_s08.jpg', alt: 'Please write 5 things', caption: '“What Remains,” part 1' },
        { src: IMG + 'L14_s09.jpg', alt: 'What Remains exercise slide', caption: '“What Remains,” part 2' },
        { src: IMG + 'L14_s14.jpg', alt: 'Case study slide', caption: 'Case study' }
      ],
      content: (
        <>
          <Card title="1 · “One word.”">
            <p className="text-sm">
              <em>“The first one that comes to mind for an old person. Write it on your card. Don’t write your name.”</em>
            </p>
            <p className="text-sm mt-1">
              Anonymity is the design: it collects the <strong>automatic</strong> association rather than the one you
              would endorse out loud. That is precisely the <strong>unintentional</strong> axis of the WEF ageism
              framework from Lecture 3 — <em>unconscious biases exclude older adults</em> — and the raw material for
              <strong> stereotype embodiment</strong>, since the words a room produces at 20 are the words that become
              self-relevant at 75.
            </p>
          </Card>
          <Card title="2 · “What Remains”">
            <p className="text-sm"><strong>Part 1 — write 5 things:</strong></p>
            <ol className="list-decimal ml-5 text-sm mt-1 space-y-0.5">
              <li>A person you can’t imagine life without</li>
              <li>A role that defines you</li>
              <li>An ability you rely on</li>
              <li>A place or home you love</li>
              <li>Something that brings you joy</li>
            </ol>
            <p className="text-sm mt-2">
              <strong>Part 2:</strong> <em>“Listen. Hand over a slip as I name each loss. Look at what you still
              hold. Write one new slip.”</em>
            </p>
          </Card>
          <Callout kind="danger" title="What the exercise is actually teaching">
            The five categories are not random — they are the <strong>five presenting concerns from the first slide
            of this lecture</strong> rendered as personal losses: the person (grief and loss), the role (identity and
            retirement), the ability (illness and functional decline), the place (relocation, institutional care),
            the joy (depression and anhedonia). Handing the slips over one at a time makes the point that later life
            is <strong>cumulative</strong> loss rather than a single event, which is why the lecture insists that
            clinicians <strong>“treat real losses as real”</strong> instead of dismissing distress as inevitable.
            <p className="mt-2">
              The final instruction — <strong>write one NEW slip</strong> — is the therapeutic half. It demonstrates
              that people do not simply end with less; they <strong>generate new sources of meaning</strong>. That is
              the experiential version of Carstensen et al. (2011): well-being rises because attention narrows toward
              what still matters. It is also the logic behind <strong>behavioral activation</strong> and
              <strong> life review</strong> in the toolkit.
            </p>
          </Callout>
          <Card title="3 · Case study — “This was not on my bingo card!”">
            <p className="text-sm">
              A married couple of <strong>retired professors, aged 72 and 90.</strong> <em>“She is assertive in
              session, bordering on aggressive. What do you wonder?”</em>
            </p>
          </Card>
          <Added title="What the case study is testing in you">
            The prompt is not asking for a diagnosis — it is checking whether your first reaction is a
            <strong> stereotype or a hypothesis</strong>. An ageist reading hears "assertive, bordering on aggressive"
            in an older woman and reaches for <em>cranky</em> or <em>stubborn</em> — the two most common stereotypes
            in the Geena Davis film analysis (32.8% and 31.9%). A clinical reading generates alternatives:
            is she <strong>compensating for hearing loss</strong> (louder, blunter — see presbycusis in Lecture 12)?
            Is she <strong>exhausted from caregiving</strong> for a spouse 18 years older? Is assertiveness simply
            <strong> who she has always been</strong> — a professor used to holding a room — which is exactly the
            lecture’s instruction to be curious about <em>who they were</em>? Is it pain, medication, or an early
            frontotemporal change (Lecture 7)? The 18-year age gap also sets up a likely caregiving and bereavement
            trajectory — the widowhood effect from Lecture 11.
          </Added>
        </>
      )
    }
  ],

  keyReview: {
    vocab: [
      { term: 'Highest suicide rate in the U.S.', tag: 'review sheet', tagColor: 'red', def: 'MEN 75 AND OLDER have the highest suicide rate of any age group in the U.S. (CDC/NCHS, 2021–22). Many older adults never get treatment: stigma, ageism, cost, access.' },
      { term: 'Levy et al. (2002)', tag: 'review sheet', tagColor: 'red', def: 'People with more POSITIVE VIEWS OF AGING lived 7.5 YEARS LONGER. 660 adults followed 23 years; held after controlling for age, sex, SES, loneliness and health.' },
      { term: 'Chang et al. (2020)', tag: 'ageism', tagColor: 'violet', def: '95.5% of 422 studies linked ageism to worse health. 7+ million people, 45 countries, 11 health domains — including ageism in the therapy room.' },
      { term: 'Perceived burdensomeness', tag: 'risk', tagColor: 'red', def: 'A key risk factor for suicidal thinking in older adults (Van Orden et al., 2010; Cukrowicz et al., 2011). "So, they take care of us. We let them."' },
      { term: 'What brings older adults to therapy', tag: 'core', def: 'Depression (often missed — dismissed as "just getting old"), anxiety (health, falls, money, being a burden), grief & loss, loneliness, illness & caregiving.' },
      { term: 'Life review', tag: 'treatment', tagColor: 'green', def: 'Revisit the life story; integrate pride and regret. A promising, well-studied approach for late-life depression (Cuijpers et al., 2014, 44 studies). Draws on a long life as a strength.' },
      { term: 'CBT & activation (adapted)', tag: 'treatment', tagColor: 'green', def: 'Link thoughts, actions and mood; rebuild rewarding activity. With older adults: slower pace, repetition, written summaries, and TREAT REAL LOSSES AS REAL.' },
      { term: 'Problem-solving therapy', tag: 'treatment', tagColor: 'green', def: 'Define the problem, brainstorm, pick a step, test it. Concrete and structured; fits disability or mild cognitive change.' },
      { term: 'Interpersonal therapy', tag: 'treatment', tagColor: 'green', def: 'Grief, role transitions, disputes, isolation. Fits widowhood, retirement and caregiving.' },
      { term: 'Carstensen et al. (2011)', tag: 'well-being', tagColor: 'sky', def: 'Well-being often rises with age — emotional experience becomes more positive, more stable and more complex. When time feels limited, people shift toward what matters most (SST).' },
      { term: 'Hill & Turiano (2014)', tag: 'well-being', tagColor: 'sky', def: 'Purpose in life predicted a longer life at every age.' },
      { term: 'Brown et al. (2019)', tag: 'relationships', tagColor: 'amber', def: 'Within 10 years of a gray divorce, 22% of women and 37% of men repartner.' }
    ],
    laws: [
      { name: 'Stereotype embodiment (why views of aging matter)', added: true, desc: 'Age stereotypes absorbed across a lifetime become self-relevant in later life and operate largely unconsciously. Proposed mechanisms for the 7.5-year gap: behavioral (health investment), psychological (will to live, resilience), and physiological (cardiovascular stress reactivity).' },
      { name: 'Interpersonal theory of suicide', added: true, desc: 'Perceived burdensomeness + thwarted belongingness + acquired capability. All three concentrate in later life, which helps explain the 75+ male pattern.' },
      { name: 'Meet them where they are', desc: 'A flexible frame (accept "hon" and small gifts; rigidity can hurt more than it protects); humor and respect; the whole person (who they WERE); practical changes (seating, hearing, home visits, shorter sessions).' }
    ],
    methods: [
      { name: 'The four therapy approaches', expand: 'CBT · PST · Life review · IPT', desc: 'CBT & activation (treat real losses as real) · problem-solving therapy (concrete, structured) · life review (long life as a strength) · interpersonal therapy (grief, role transitions, isolation). Best paired with the medical team: medication, hearing, sleep, pain.' },
      { name: 'Two numbers from this lecture', expand: '7.5 and 75+', desc: '7.5 YEARS longer life with positive views of aging (Levy 2002). MEN 75+ have the highest U.S. suicide rate.' },
      { name: 'Life review = Erikson + McAdams', expand: 'Theory made treatment', added: true, desc: 'Life review operationalizes Ego Integrity vs. Despair (L2) and McAdams’ life-story model (L2/L9) as a therapy for late-life depression.' }
    ]
  },

  questions: [
    { q: 'Which group has the highest suicide rate of any age group in the United States?', type: 'mcq', difficulty: 'E',
      choices: ['Women aged 18–24', 'Men aged 45–54', 'Men aged 75 and older', 'Women aged 65–74'],
      correct: 2,
      explanation: 'Men 75 and older (CDC/NCHS, 2021–22). The slide adds that many older adults never get treatment because of stigma, ageism, cost and access.' },
    { q: 'Why is suicide risk elevated in older men, and what barriers keep them from treatment?', type: 'saq', difficulty: 'H', added: true,
      sampleAnswer: 'Men 75 and older have the highest suicide rate of any age group in the United States. Several factors converge. Attempts in this group are more often planned and use more lethal means, and someone living alone is less likely to be discovered in time, so a smaller number of attempts produces more deaths. Later life also concentrates losses — spouse, health, role, independence and autonomy — and perceived burdensomeness, the belief that one is a cost to the people one loves, is a key risk factor for suicidal thinking in older adults.\n\nThe barriers the slide names are stigma, ageism, cost and access. Ageism matters in a specific way here: depression in older adults is often missed because it is dismissed as "just getting old," so the condition most associated with suicide frequently goes untreated. Hospice risk-factor lists converge on the same profile — age 75 and older, White, male, veteran, living alone, rural, with a firearm readily available.',
      keyPoints: ['Men 75+ have the highest rate', 'More lethal means / planned attempts / living alone', 'Accumulated losses in later life', 'Perceived burdensomeness as a key risk factor', 'Barriers: stigma, ageism, cost, access — depression dismissed as "just getting old"'],
      explanation: 'The review sheet asks who has the highest suicide risk; the explanation is added reasoning drawing on the hospice deck and the burdensomeness slide.' },
    { q: 'Levy, Slade, Kunkel & Kasl (2002) found that people with more positive views of aging lived how much longer?', type: 'mcq', difficulty: 'M',
      choices: ['1.5 years longer', '3 years longer', '7.5 years longer', '15 years longer'],
      correct: 2,
      explanation: '7.5 years longer — 660 adults followed for 23 years, and the gap held after accounting for age, sex, socioeconomic status, loneliness and health.' },
    { q: 'Explain the importance of having a positive perception of aging, citing the evidence and at least two proposed mechanisms.', type: 'saq', difficulty: 'H',
      sampleAnswer: 'Positive self-perceptions of aging are associated with greater longevity. Levy, Slade, Kunkel and Kasl (2002) followed 660 adults for 23 years and found that those with more positive views of aging lived 7.5 years longer. Crucially, the gap held after accounting for age, sex, socioeconomic status, loneliness and health, so it is not simply that healthier or wealthier people feel better about aging.\n\nSeveral mechanisms have been proposed. Behaviorally, people who expect a good old age invest in it through exercise, diet, medication adherence and preventive care, while those who believe decline is inevitable see little point. Psychologically, positive expectations support the will to live and resilience and recovery after illness. Physiologically, negative age stereotypes have been linked to stronger cardiovascular stress responses, which damage the system over decades.\n\nThis finding also reframes ageism as a health exposure rather than only a social harm — Chang and colleagues (2020) found that 95.5% of 422 studies linked ageism to worse health across more than seven million people in 45 countries. That is why the language and imagery interventions from the ageism unit matter: they shape the self-perceptions that predict how long people live.',
      keyPoints: [
        'Levy et al. (2002): 7.5 years longer life',
        '660 adults, 23 years; held after controlling for SES, loneliness, health',
        'At least two mechanisms (behavioral, psychological, physiological)',
        'Connects to ageism as a health risk (Chang et al., 2020: 95.5% of 422 studies)'],
      explanation: 'The review sheet asks this directly: "What is the importance of having a positive perception of aging?" Expect it as an essay.' },
    { q: 'What does "treat real losses as real" mean as a CBT adaptation for older adults?', type: 'mcq', difficulty: 'H',
      choices: [
        'Encourage clients to dwell on their losses',
        'Recognize that statements like "my friends are dying and I can’t drive" are accurate, not cognitive distortions to be disputed',
        'Avoid discussing loss in therapy',
        'Refer all grieving clients elsewhere'],
      correct: 1,
      explanation: 'Standard CBT challenges distorted thinking, but many older adults’ negative statements are factually true. The adaptation is to validate the loss and work on the response rather than dispute the belief. Other adaptations: slower pace, repetition, written summaries.' },
    { q: 'What is perceived burdensomeness, and why does it matter clinically?', type: 'saq', difficulty: 'M',
      sampleAnswer: 'Perceived burdensomeness is the belief that one is a cost or liability to the people one cares about, and it is a key risk factor for suicidal thinking in older adults (Van Orden et al., 2010; Cukrowicz et al., 2011). It is one component of the interpersonal theory of suicide, alongside thwarted belongingness and acquired capability, and all three tend to concentrate in later life.\n\nClinically it matters because it points directly to an intervention. As the guest lecturer put it, "So, they take care of us. We let them" — letting an older adult contribute, give advice, or care for others directly contradicts the belief that they are only a cost. This connects to Erikson’s generativity and to the finding that purpose in life predicted a longer life at every age (Hill & Turiano, 2014).',
      keyPoints: ['Belief that one is a burden/cost to loved ones', 'Key risk factor for suicidal thinking in older adults', 'Van Orden / Cukrowicz citation', 'Intervention: let them contribute — "they take care of us, we let them"'],
      explanation: 'Her closing line is the clinical takeaway, and it links to generativity and purpose.' },
    { q: 'According to Carstensen et al. (2011), how does emotional experience change with age, and why?', type: 'mcq', difficulty: 'M',
      choices: [
        'More negative and less stable, due to accumulating losses',
        'More positive, more stable and more complex, because when time feels limited people shift toward what matters most',
        'Unchanged across adulthood',
        'More volatile due to hormonal change'],
      correct: 1,
      explanation: 'Based on experience sampling over 10 years. The explanation is socioemotional selectivity theory stated almost verbatim — the same theory from Lecture 1 and the same mechanism behind the positivity effect in Lecture 11.' }
  ]
};
