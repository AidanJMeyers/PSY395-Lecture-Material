import React from 'react';
import { Callout, Table, Added } from '../components/Visual.jsx';

// Final exam review — organized line-by-line from Dr. Held's "Aging Final Review" sheet.
// Each item: `q` = her review-sheet wording, `from` = where it lives in the dashboard,
// `link` = tab id to jump to, `content` = the answer.

export const finalInfo = {
  date: 'Thu, Dec 10 · 11 AM',
  format: '30 multiple choice · 4 short answer essays',
  note: 'Her sheet says: "Everything in power points, she also uploaded the guest lectures." Both guest lectures are in the dashboard as Lectures 13 and 14.'
};

export const finalSections = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'foundations',
    title: 'Foundations & Definitions',
    items: [
      {
        id: 'f1',
        q: 'Gerontology vs. geropsychology',
        from: 'L1 · L11',
        link: 'ch11',
        content: (
          <>
            <Table
              headers={['Term', 'Definition', 'Who']}
              rows={[
                [<strong key="a">Gerontology</strong>, 'The multidisciplinary scientific STUDY of aging across the human lifespan — holistic, "not simply medical"', 'Researchers, program developers'],
                [<strong key="b">Geriatrics</strong>, 'The branch of MEDICINE — prevention, diagnosis and treatment of aging-related disease', 'Physicians'],
                [<strong key="c">Geropsychology</strong>, 'PSYCHOLOGY services to older adults, families, and social service/residential organizations — anxiety and depression, dementia and lifestyle changes, grief, loss, chronic illness, end-of-life care, age-related stressors', 'Clinical psychologists']
              ]}
            />
            <Callout kind="tip" title="One line">
              <strong>Gerontology studies aging · geriatrics treats the body · geropsychology treats the mind.</strong>
            </Callout>
          </>
        )
      },
      {
        id: 'f2',
        q: 'Psychological vs. physical vs. social age',
        from: 'L1',
        link: 'ch1',
        content: (
          <>
            <p className="text-sm mb-2">
              These are the three components of <strong>functional age</strong> — how well a person actually functions —
              as opposed to <strong>chronological age</strong>, the actual years since birth.
            </p>
            <Table
              headers={['Component', 'Measures', 'Indicators on the slide']}
              rows={[
                [<strong key="a">Biological (physical) age</strong>, 'How well the body is functioning', 'Cardiovascular functioning · respiratory (lung) functioning · muscle and bone strength · cellular aging'],
                [<strong key="b">Psychological age</strong>, 'How well the mind is functioning; adaptive capacity', 'Reaction time · memory · learning ability · intelligence'],
                [<strong key="c">Social age</strong>, 'Roles and expectations relative to social norms', 'Work roles · family status · position in the community']
              ]}
            />
            <Callout kind="info" title="Her framing sentence">
              "Based on these other ages, someone is functionally ___ y/o biologically, ___ psychologically,
              ___ socially." Chronological age is objective but a <strong>poor predictor of functioning</strong> — which
              is exactly why ageism based on it is irrational.
            </Callout>
          </>
        )
      },
      {
        id: 'f3',
        q: 'Normative age-graded vs. normative history-graded vs. nonnormative influences',
        from: 'L1',
        link: 'ch1',
        content: (
          <Table
            headers={['Type', 'Definition', 'Who it affects', 'Her example']}
            rows={[
              [<strong key="a">Normative age-graded</strong>, 'Occur with most people at roughly the same age', 'Everyone, at a predictable AGE', <strong key="a2">Puberty</strong>],
              [<strong key="b">Normative history-graded</strong>, 'Events common in the culture at certain times — they define a cohort', 'A whole society, at one TIME in history', <strong key="b2">Pandemic, war</strong>],
              [<strong key="c">Nonnormative</strong>, 'Random or rare events affecting development in individuals', 'One PERSON', <strong key="c2">Car accident</strong>]
            ]}
          />
        )
      },
      {
        id: 'f4',
        q: 'Primary, secondary, tertiary, optimal aging',
        from: 'L1',
        link: 'ch1',
        content: (
          <>
            <Table
              headers={['Type', 'Her definition', 'Her example']}
              rows={[
                [<strong key="a">Primary (1°)</strong>, <strong key="a1">Normal/expected change over time</strong>, 'Memory changes; graying hair'],
                [<strong key="b">Secondary (2°)</strong>, <strong key="b1">Change related to disease</strong>, 'Cancer; type 2 diabetes'],
                [<strong key="c">Tertiary (3°)</strong>, <strong key="c1">Rapid loss right before death</strong>, 'Loss of ambulation, vitals dropping'],
                [<strong key="d">Optimal</strong>, <strong key="d1">People become better with age in certain functions</strong>, 'Knowledge/skill expands']
              ]}
            />
            <Callout kind="warn" title="The tested distinction">
              Primary vs. secondary is about <strong>cause, not severity</strong>. Universal from simply living longer
              → primary. Traceable to a disease or modifiable risk factor → secondary. Her sheet spells out the first
              two, so expect them as an MC item.
            </Callout>
          </>
        )
      },
      {
        id: 'f5',
        q: 'Socioemotional selectivity theory',
        from: 'L1 · L10 · L11 · L14',
        link: 'ch1',
        content: (
          <>
            <p className="text-sm">
              <strong>Laura Carstensen.</strong> People <strong>perceive their time as limited</strong> and therefore
              <strong> prioritize emotionally meaningful experiences and relationships.</strong> The driver is
              <strong> perceived time remaining, not chronological age</strong> — which is why a young person with a
              terminal illness shows the same pattern.
            </p>
            <Callout kind="tip" title="SST is the course’s connective tissue — it explains four other findings">
              <ul className="list-disc ml-5 space-y-0.5 text-sm">
                <li><strong>L10:</strong> social network <em>quantity</em> declines but <em>quality</em> persists — pruning toward the most meaningful ties.</li>
                <li><strong>L11:</strong> the <strong>positivity effect</strong> — attention and memory shift toward positive information.</li>
                <li><strong>L14:</strong> Carstensen et al. (2011) — emotional experience becomes more positive, stable and complex because "when time feels limited, people shift toward what matters most."</li>
                <li><strong>L8:</strong> creativity shifts from novel products toward valued participation.</li>
              </ul>
            </Callout>
          </>
        )
      }
    ]
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ageism',
    title: 'Ageism',
    items: [
      {
        id: 'a1',
        q: 'Understand ageism — e.g. less competent, employment discrimination, "can\'t use technology"',
        from: 'L3',
        link: 'ch3',
        content: (
          <>
            <Callout kind="info" title="Definition">
              <strong>Prejudice and discrimination faced by someone due to their chronological age.</strong> It can be
              faced by someone of <strong>ANY age.</strong> The ASA guide adds the triad: how we
              <strong> think (stereotypes), feel (prejudice) and act (discrimination).</strong>
            </Callout>
            <p className="text-sm mt-2"><strong>Her three examples, matched to the course material:</strong></p>
            <Table
              headers={['Example', 'Where it shows up']}
              rows={[
                ['Seen as less competent', 'ASA stereotype "older adults can’t learn new things / become incompetent with age"; film characters 50+ shown as "senile" 4× more often for women'],
                ['Employment discrimination', 'INSTITUTIONAL ageism in the WEF framework — discrimination through organizational policies and practices, e.g. excluding older adults from hires'],
                ['"Can’t use technology"', 'Named directly in the ASA guide; her Disrupt Aging image comparison contrasted "technology alone" vs. "assistance"']
              ]}
            />
            <Callout kind="danger" title="Don’t forget the “positive” forms">
              <strong>Compassionate ageism</strong> — treating older adults as needing protection ("our poor elderly").
              <strong> Benevolent ageism</strong> — positive stereotyping (wise, all-knowing). Both are still ageism
              because both substitute a group assumption for the individual.
            </Callout>
            <Added title="Two more reasons ageism matters for the final">
              <strong>Why it happens:</strong> <em>terror management theory</em> (people with dread about their own
              mortality avoid being close to older adults) and the <em>modernization hypothesis</em> (urbanization →
              older adults seen as irrelevant). <strong>Its health cost:</strong> Chang et al. (2020) — 95.5% of 422
              studies linked ageism to worse health across 7M+ people in 45 countries (Lecture 14).
            </Added>
          </>
        )
      },
      {
        id: 'a2',
        q: 'Types of ageism from the World Economic Forum — what are those types?',
        from: 'L3',
        link: 'ch3',
        content: (
          <>
            <Table
              headers={['Type', 'Her definition']}
              rows={[
                [<strong key="a">Personal</strong>, 'Individuals hold prejudiced beliefs about aging'],
                [<strong key="b">Institutional</strong>, 'Discrimination through organizational policies and practices (e.g. excluding older adults from hires)'],
                [<strong key="c">Intentional</strong>, 'Deliberate discrimination against an older adult'],
                [<strong key="d">Unintentional</strong>, 'Unconscious biases exclude older adults']
              ]}
            />
            <Callout kind="tip" title="They are a 2×2, not four boxes">
              <strong>Personal vs. institutional</strong> = WHERE it lives. <strong>Intentional vs. unintentional</strong>
              = WHETHER it was meant. Every real case has one value on each axis.
            </Callout>
          </>
        )
      },
      {
        id: 'a3',
        q: 'What is the Ageless Test and what did they find when they used it?',
        from: 'L3',
        link: 'ch3',
        content: (
          <>
            <p className="text-sm">
              <strong>Geena Davis</strong> founded the <strong>Institute on Gender in Media (GDIGM)</strong> and studied
              <strong> 30 top-grossing films from 2019</strong> in the <strong>US, UK, France and Germany</strong>,
              employing <strong>The Ageless Test</strong>. A film passes if it has a <strong>non-stereotypical female
              character age 50+</strong> who is <strong>essential to the plot</strong> and <strong>presented in human
              ways</strong>. Findings published as <em>"Frail, Frumpy and Forgotten."</em>
            </p>
            <Callout kind="danger" title="What they found">
              <ul className="list-disc ml-5 space-y-0.5">
                <li>Only <strong>1 in 4 films (25%)</strong> passed.</li>
                <li><strong>0% of females aged 50+ had leading roles.</strong></li>
                <li>Compared with men 50+, women 50+ were <strong>7× more likely homebound</strong>, <strong>4×</strong> "senile", <strong>4×</strong> feeble, <strong>4×</strong> frumpy, <strong>2×</strong> unattractive.</li>
                <li><strong>56.9%</strong> of characters 50+ carried at least one stereotype, <strong>two on average</strong> — most often stubborn (32.8%) and cranky (31.9%).</li>
              </ul>
            </Callout>
          </>
        )
      },
      {
        id: 'a4',
        q: 'What is the multiple jeopardy hypothesis?',
        from: 'L3',
        link: 'ch3',
        content: (
          <>
            <p className="text-sm">
              <strong>Deborah King.</strong> An individual with <strong>multiple marginalized identities experiences
              compounded disadvantages from the INTERACTION of those identities</strong> — they multiply rather than
              simply add.
            </p>
            <Callout kind="tip" title="Know the two opposing views too">
              <strong>Age-as-a-leveler:</strong> social inequalities become <em>less</em> pronounced because aging
              people experience a similar process — the environment equalizes. <strong>Inoculation hypothesis:</strong>
              individuals with lifelong discrimination develop coping mechanisms so as not to be affected by ageism —
              the individual is hardened.
            </Callout>
          </>
        )
      }
    ]
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'personality',
    title: 'Personality Across the Lifespan',
    items: [
      {
        id: 'p1',
        q: 'Age trends for the Big 5',
        from: 'L2',
        link: 'ch2',
        content: (
          <>
            <Table
              headers={['Trait', 'Direction with age', 'Detail']}
              rows={[
                [<strong key="o">Openness</strong>, <span key="o2" className="text-red-700 font-bold">Decreases ↓</span>, 'Gradual decline'],
                [<strong key="c">Conscientiousness</strong>, <span key="c2" className="text-emerald-700 font-bold">Increases ↑</span>, 'From young adulthood into midlife, then plateaus and may decline slightly in later life'],
                [<strong key="e">Extraversion</strong>, <span key="e2" className="text-slate-700 font-bold">Stable ~</span>, 'Relatively stable or a modest decline; facets may change differently'],
                [<strong key="a">Agreeableness</strong>, <span key="a2" className="text-emerald-700 font-bold">Increases ↑</span>, 'More cooperative, compassionate, emotionally mature'],
                [<strong key="n">Neuroticism</strong>, <span key="n2" className="text-red-700 font-bold">Decreases ↓</span>, 'Substantial individual variation']
              ]}
            />
            <Callout kind="tip" title="Two up, two down, one flat">
              Up: <strong>C</strong> and <strong>A</strong>. Down: <strong>O</strong> and <strong>N</strong>.
              Flat: <strong>E</strong>. Bonus connection: the two that rise, <strong>agreeableness and
              conscientiousness, are exactly the two traits that are PROTECTIVE for heart health.</strong>
            </Callout>
            <Callout kind="warn" title="The trap">
              Conscientiousness is the only three-part trajectory — <em>increases → plateaus → may decline slightly.</em>
              An answer that says only "increases" is incomplete.
            </Callout>
          </>
        )
      },
      {
        id: 'p2',
        q: '3 theorists in relationship to personality over the lifespan — know them and understand the perspective',
        from: 'L2',
        link: 'ch2',
        content: (
          <>
            <div className="space-y-2">
              <div className="border-2 border-amber-300 bg-amber-50 rounded p-3">
                <div className="font-bold text-amber-900">1. Erik Erikson — psychosocial stages</div>
                <div className="text-sm text-amber-950 mt-1">
                  <strong>8 stages = 8 great struggles</strong>; each a crisis between two poles, and
                  <strong> optimal development is contingent on crisis resolution.</strong> The two relevant here:
                  <strong> Generativity vs. Stagnation (40–65)</strong> — contribution to society and younger
                  generations; and <strong>Ego Integrity vs. Despair (65+)</strong> — life fulfillment vs. bitterness
                  and regret. <em>Criticism she wrote:</em> criticized for demarcated stages and inability to move
                  forward without resolving each conflict — <strong>not always linear or mutually exclusive.</strong>
                </div>
              </div>
              <div className="border-2 border-violet-300 bg-violet-50 rounded p-3">
                <div className="font-bold text-violet-900">2. Carl Jung — adult development &amp; individuation</div>
                <div className="text-sm text-violet-950 mt-1">
                  <strong>First theorist to discuss personality development during adulthood.</strong> Introduced
                  extroverts/introverts; invented the notion of midlife crisis (his term: <strong>"midlife
                  transition"</strong>, "the afternoon of life"). <strong>Four elements:</strong> ① pendulum swings
                  extraversion ↔ introversion; ② the <strong>shadow</strong> is confronted; ③ embracing opposite-gender
                  archetypes (<strong>anima</strong> = unconscious feminine, <strong>animus</strong> = unconscious
                  masculine); ④ shifting from Ego to true Self = <strong>individuation</strong>. First 30–40 = building
                  the ego; ~40+ = look inward, internal validation.
                </div>
              </div>
              <div className="border-2 border-sky-300 bg-sky-50 rounded p-3">
                <div className="font-bold text-sky-900">3. Dan McAdams — life-story model</div>
                <div className="text-sm text-sky-950 mt-1">
                  Considering <strong>only dispositional traits (the five-factor model) misses important
                  considerations.</strong> People create a <strong>life story</strong> based on <strong>where they have
                  been, where they are going, and who they want to become.</strong> Most important is the
                  <strong> changing personal identity reflected in the emotions conveyed.</strong> Two themes:
                  <strong> agency</strong> (autonomy and power of self — "I") and <strong>communion</strong> (love and
                  sense of belongingness — "we").
                </div>
              </div>
            </div>
            <Callout kind="tip" title="If she asks for “the perspective,” give the through-line">
              All three argue <strong>personality keeps developing in adulthood</strong>, against the "set in plaster
              by 30" view. Erikson frames it as <em>sequential crises</em>, Jung as <em>inward turning and
              integration</em>, McAdams as <em>an evolving narrative</em>. The current consensus — personality is
              <strong> relatively stable throughout the lifespan, although some changes are noted</strong> — sits
              between the extremes. (A 4th name worth knowing: <strong>Elliott Jaques</strong> coined the term
              "midlife crisis"; Jung invented the concept.)
            </Callout>
          </>
        )
      }
    ]
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'guest',
    title: 'Guest Lectures',
    items: [
      {
        id: 'g1',
        q: 'Suicide risk — who has the highest suicide risk in the US?',
        from: 'L14 (guest) · L13',
        link: 'ch14',
        content: (
          <>
            <Callout kind="danger" title="The answer">
              <strong>Men 75 and older have the highest suicide rate of any age group in the U.S.</strong>
              (CDC/NCHS, 2021–22). The slide adds: <strong>many older adults never get treatment — stigma, ageism,
              cost, access.</strong>
            </Callout>
            <p className="text-sm mt-2"><strong>Why:</strong></p>
            <ul className="list-disc ml-5 text-sm space-y-0.5">
              <li><strong>Perceived burdensomeness</strong> is a key risk factor for suicidal thinking in older adults (Van Orden et al., 2010; Cukrowicz et al., 2011).</li>
              <li><strong>Depression is often missed — dismissed as "just getting old."</strong></li>
              <li>More lethal means and planned attempts; living alone reduces chance of rescue.</li>
              <li>The hospice deck lists the same profile: <strong>age 75+, White, male, veteran</strong>, history of depression/PTSD, living alone, rural, <strong>firearm readily available</strong>, prior self-harm.</li>
            </ul>
            <Callout kind="tip" title="Her clinical counter-move">
              <em>"So, they take care of us. We let them."</em> Letting an older adult contribute directly
              contradicts the burdensomeness belief — which links to Erikson's <strong>generativity</strong> and to
              Hill &amp; Turiano (2014): <strong>purpose in life predicted a longer life at every age.</strong>
            </Callout>
          </>
        )
      },
      {
        id: 'g2',
        q: 'What is the importance of having a positive perception of aging?',
        from: 'L14 (guest) · L11',
        link: 'ch14',
        content: (
          <>
            <Callout kind="danger" title="The number to memorize">
              <strong>People with more positive views of aging lived 7.5 YEARS LONGER.</strong> 660 adults followed
              for 23 years; the gap <strong>held after accounting for age, sex, socioeconomic status, loneliness, and
              health.</strong>
              <div className="text-xs mt-1">Levy, Slade, Kunkel &amp; Kasl (2002), <em>Journal of Personality and Social Psychology</em></div>
            </Callout>
            <p className="text-sm mt-2">
              The Mental Health lecture states the same principle: <strong>positive self-perceptions of aging are
              associated with greater longevity.</strong>
            </p>
            <Added title="Mechanisms (for the essay)">
              <strong>Behavioral</strong> — people who expect a good old age invest in it (exercise, diet, adherence,
              preventive care). <strong>Psychological</strong> — positive expectations support will to live and
              resilience/recovery. <strong>Physiological</strong> — negative age stereotypes are linked to greater
              cardiovascular stress responses. <strong>Stereotype embodiment:</strong> stereotypes absorbed over a
              lifetime become self-relevant in later life and operate unconsciously.
            </Added>
            <Callout kind="tip" title="Why this is the course’s keystone finding">
              It converts ageism from a social harm into a <strong>health exposure</strong>. Chang et al. (2020):
              <strong> 95.5% of 422 studies</strong> linked ageism to worse health — 7M+ people, 45 countries, 11
              health domains. So the ASA language rules, the Disrupt Aging imagery and the rejection of "anti-aging"
              are not etiquette; they shape the self-perceptions tied to 7.5 years of life.
            </Callout>
          </>
        )
      },
      {
        id: 'g3',
        q: 'Guest lectures — the rest of what they covered',
        from: 'L13 · L14',
        link: 'ch13',
        content: (
          <>
            <p className="text-sm mb-2">Her sheet says "she also uploaded the guest lectures," so the rest is fair game:</p>
            <Table
              headers={['Guest lecture', 'Key content']}
              rows={[
                [<strong key="a">Dr. Stacey Dunn — "Old Is Not a Diagnosis" (L14)</strong>, 'What brings older adults to therapy (depression often missed, anxiety, grief & loss, loneliness, illness & caregiving) · suicide risk · views of aging · the toolkit: CBT & activation ("treat real losses as real"), problem-solving therapy, life review (Cuijpers 2014, 44 studies), interpersonal therapy · perceived burdensomeness · Carstensen (2011) well-being rises · "needs don’t retire"'],
                [<strong key="b">AdventHealth Hospice — "Hospice 101" (L13)</strong>, 'History (Kübler-Ross 1969; first US hospice 1974; Medicare benefit 1982) · hospice vs. palliative care · the "good death" · myths vs. facts · Medicare eligibility · the interdisciplinary team · 13 months of bereavement support · veterans and PTSD']
              ]}
            />
          </>
        )
      }
    ]
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'social',
    title: 'Social Relationships',
    items: [
      {
        id: 's1',
        q: 'Why community and social relationships are important for this age',
        from: 'L10 · L11 · L7',
        link: 'ch10',
        content: (
          <>
            <Callout kind="danger" title="The mortality finding">
              Having <strong>no friends or poor-quality friendships</strong> is tied to <strong>2× premature death
              risk</strong> (Holt-Lunstad et al., 2010) — <strong>308,849 participants.</strong>
            </Callout>
            <p className="text-sm mt-2"><strong>Benefits of friendship, especially having a confidant:</strong></p>
            <ul className="list-disc ml-5 text-sm space-y-0.5">
              <li><strong>Life satisfaction</strong> (Powdthavee, 2008)</li>
              <li><strong>Mental health</strong> (E. D. Hall et al., 2020)</li>
              <li><strong>Episodic memory preservation</strong> (Sharifian et al., 2020)</li>
            </ul>
            <p className="text-sm mt-2"><strong>Physiological mechanisms:</strong> lower blood pressure when talking to a friend (Holt-Lunstad et al., 2007); less heart rate reactivity with a friend during a tough task (Kamarck et al., 1990).</p>
            <Callout kind="tip" title="Her discussion question: why friendships and not family?">
              Friendships are <strong>chosen and voluntary</strong>; family ties are <strong>obligatory</strong> and
              carry conflict, caregiving burden and fear of being a burden. Friends are usually <strong>age
              peers</strong>. And under <strong>SST</strong>, the friends who remain were actively selected for
              emotional reward.
            </Callout>
            <Callout kind="info" title="Pull in the other lectures for a full essay">
              <strong>L7:</strong> "remaining socially and cognitively active" is a dementia <em>protective</em>
              factor; social isolation and loneliness are risk factors. <strong>L11:</strong> isolation/loneliness is a
              mental-disorder risk factor, and 72% of grandparents vs. 62% of non-grandparents hardly ever feel
              isolated. <strong>L10:</strong> institutions that generate friendship (school, work) disappear in later
              life — nothing automatically replaces them.
            </Callout>
          </>
        )
      },
      {
        id: 's2',
        q: 'What are weak ties — how are they defined, how do they impact us?',
        from: 'L10',
        link: 'ch10',
        content: (
          <>
            <Callout kind="info" title="Definition">
              <strong>Peripheral ties / "weak ties" / consequential strangers</strong> are connections that are
              <strong> amicable and cordial — "low intimacy."</strong> Examples: <strong>neighbors, friends of
              friends, coworkers, people you see at the gym.</strong> A weak tie <strong>can progress to close
              friendship over time, or be the new status of a once-close friendship.</strong>
            </Callout>
            <Callout kind="danger" title="How they impact us">
              <strong>People with more weak-tie interactions are happier</strong> (Sandstrom &amp; Dunn, 2014).
              <strong> Weak ties contribute to our social and emotional well-being.</strong>
              <p className="mt-1 italic">"You're in the same place at the same time as the other person, so there's always something in common." — Dr. Sandstrom</p>
            </Callout>
            <Added title="Why they matter especially in later life">
              Low-cost and low-risk; a source of novelty and information close ties cannot provide; and the
              <strong> pipeline for new close friendships</strong> as old ones are lost to death, relocation or
              illness. Note the tension worth raising in an essay: <strong>SST says older adults prune peripheral
              contacts</strong>, yet this literature says those contacts still carry real well-being value.
            </Added>
          </>
        )
      },
      {
        id: 's3',
        q: 'Gray divorce and living together (LAT) — what this is and why they do it',
        from: 'L10 · L14',
        link: 'ch10',
        content: (
          <>
            <div className="grid md:grid-cols-2 gap-3">
              <div className="border-2 border-red-300 bg-red-50 rounded p-3">
                <div className="font-bold text-red-900">Gray divorce</div>
                <div className="text-sm text-red-950 mt-1">
                  Divorce in older adulthood, increasingly common because of <strong>greater acceptability of divorce
                  and longer life expectancy.</strong> <strong>Major life transitions unmask incompatibilities</strong>
                  — specifically the <strong>empty nest</strong> and <strong>retirement</strong>. <strong>Second
                  marriages have a greater likelihood of divorce</strong> than first marriages ("divorce
                  proneness"). Chart: ~200k divorces/yr among 50+ in 1990 → ~600k in 2009 → 800k projected 2030.
                </div>
              </div>
              <div className="border-2 border-sky-300 bg-sky-50 rounded p-3">
                <div className="font-bold text-sky-900">LAT — Living Apart Together</div>
                <div className="text-sm text-sky-950 mt-1">
                  <strong>Committed romantic partners living in separate residences</strong> — <strong>3.89 million
                  married Americans.</strong> Couples who meet later in life and decide against living together
                  <strong> can experience mental health benefits.</strong>
                </div>
              </div>
            </div>
            <Callout kind="tip" title="Why they do it — the “why” half of her question">
              <strong>Gray divorce:</strong> people live long enough that an unhappy marriage still has decades to
              run; children and work supplied structure, and when those end the couple faces unstructured time and
              fewer shared projects. <strong>LAT:</strong> protects independence, keeps a long-held home, preserves an
              estate for children, avoids remarriage penalties for pensions/Social Security, and avoids becoming a
              full-time caregiver. Her prompt flagged <strong>diverging care needs</strong> as the tension — a LAT
              partner may have no legal standing if the other's health declines.
            </Callout>
            <Callout kind="info" title="The sequel from the guest lecture">
              Within 10 years of a gray divorce, <strong>22% of women and 37% of men repartner</strong>
              (Brown et al., 2019).
            </Callout>
          </>
        )
      }
    ]
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'creativity',
    title: 'Creativity & Wisdom',
    items: [
      {
        id: 'c1',
        q: 'Creativity — how is it defined and understood in older adulthood? Tasks and measures used',
        from: 'L8',
        link: 'ch8',
        content: (
          <>
            <Callout kind="info" title="Her definitions">
              <strong>Imagination</strong> = mentalizing with concepts <strong>impossible or probable but not yet
              realized.</strong> <strong>Creativity</strong> = <strong>the process harnessing imagination in which
              these are made.</strong> (Imagination is thinking it; creativity is making it.)
            </Callout>
            <Callout kind="danger" title="The headline claim">
              <strong>Creativity remains stable in later life — but it CHANGES FORM.</strong> It holds because it
              <strong> also draws on crystallized intelligence, wisdom, expertise and life experience</strong>, which
              are maintained and increase across adulthood. <strong>Divergent thinking performance wanes</strong> —
              but that is a problem with the <em>measure</em>, not proof that creativity declines.
            </Callout>
            <p className="text-sm mt-2"><strong>The four types in older adulthood:</strong></p>
            <Table
              headers={['Type', 'Her definition']}
              rows={[
                ['Eminent creativity', 'Major contributions to society'],
                ['Creative potential and processes', 'Flexibility in thinking'],
                ['Everyday creativity', 'Hobbies, crafts, storytelling, gardening'],
                ['Creative proactivity', 'Finding new ways to navigate aging-related issues and handle new changes that come with aging']
              ]}
            />
            <Callout kind="tip" title="Her key line">
              <strong>"The process of creating is more important than producing a novel product."</strong> In the
              literature: youth creativity = <em>novel and original thoughts/products/processes, in comparison to
              others</em>; older-adult creativity = <em>valued activities participated in WITHOUT a product, with
              emphasis on self.</em>
            </Callout>
            <p className="text-sm mt-2"><strong>Tasks and measures (she asks for these explicitly):</strong></p>
            <Table
              headers={['Measure', 'What it does', 'Problem in older adulthood']}
              rows={[
                [<strong key="a">Alternate Uses Task</strong>, 'List as many uses as possible for an object (the class used a glass vase). Assesses divergent thinking — "thinking outside the box"', 'Leans on fluid intelligence and processing speed, both of which decline'],
                [<strong key="b">Problem-solving tasks</strong>, 'e.g. the egg-drop challenge: keep an egg dropped from 30 ft from breaking', 'Fairer across ages — a real constraint with many valid solutions'],
                [<strong key="c">Creative proactivity scenario</strong>, 'Real-life problem solving as the measure of creativity', 'The lecture’s proposed alternative']
              ]}
            />
            <Added title="Scoring the Alternate Uses Task">
              <strong>Fluency</strong> (how many) · <strong>flexibility</strong> (how many categories) ·
              <strong> originality</strong> (how unusual) · <strong>elaboration</strong> (how detailed). Fluency is
              partly a speed measure — the root of the fairness problem. Her annotation: fluid intelligence and
              processing speed are <strong>"over-relied on in our measures/tasks → penalizing older adults."</strong>
              Peaks: creativity peaks <strong>in the 40s on average</strong>; <strong>scientists</strong> show later
              and longer production, <strong>artists</strong> earlier peaks with decline in their 70s.
            </Added>
          </>
        )
      },
      {
        id: 'c2',
        q: 'Wisdom — how do you become wise? Age ≠ wisdom. What makes a person wise? How can younger adults be wise?',
        from: 'L9',
        link: 'ch9',
        content: (
          <>
            <Callout kind="danger" title="Her central line — quote it">
              <strong>"Age gives us opportunities for experience. It does not automatically give us wisdom."</strong>
              Attaining wisdom depends on the ability to <strong>integrate experiences and utilize these experiences
              in a REFLECTIVE manner</strong> (Baltes &amp; Staudinger, 2000).
            </Callout>
            <p className="text-sm mt-2">
              <strong>How do you become wise?</strong> Experience is the <em>raw material</em>; <strong>reflection is
              the process</strong> that converts it into wisdom. Two people can live the same 80 years and only one
              becomes wise.
            </p>
            <p className="text-sm mt-2"><strong>How can younger adults be wise?</strong> — her sheet asks this directly:</p>
            <Callout kind="tip" title="The answer follows from the definition">
              If wisdom comes from <em>reflecting on</em> experience rather than from accumulating years, then a
              younger adult who reflects deeply on the experiences they <em>have</em> had can be wise. The
              <strong> wise reasoning</strong> components are not age-dependent — <strong>intellectual humility,
              recognizing uncertainty and change, seeking others' perspectives, integrating different
              perspectives</strong> — and the emotional qualities are not either: wise individuals are more
              <strong> empathetic, more accurate in their perceptions, and more considerate of the welfare of
              others.</strong> Some researchers argue <strong>empathy and understanding are more closely related to
              wisdom than age or experience.</strong> Wisdom is also best measured <em>situationally</em>: a person can
              reason wisely about one problem and poorly about another.
            </Callout>
            <p className="text-sm mt-2"><strong>What makes a person wise — the definitions:</strong></p>
            <Table
              headers={['Source', 'Definition', 'Keyword']}
              rows={[
                ['Framing', 'Wisdom = the synthesis of intelligence and creativity', 'synthesis'],
                ['APA Dictionary', 'Ability to make sound decisions, find good answers to difficult life questions, and give advice about complex problems of everyday life and interpersonal relationships', 'judgment'],
                [<strong key="b">Baltes et al. (1992)</strong>, 'Expert level knowledge and judgment in the fundamental pragmatics of life: factual knowledge, procedural knowledge, knowledge of life’s contexts, relativism, uncertainty', <strong key="b2">expertise</strong>],
                [<strong key="c">Erikson et al. (1986)</strong>, 'An informed and detached concern with life itself in the face of death itself', <strong key="c2">death</strong>],
                [<strong key="d">Meacham (1990)</strong>, 'A balance between confidence in knowledge and understanding that knowledge is fallible', <strong key="d2">fallibility</strong>],
                [<strong key="e">Labouvie-Vief (2003)</strong>, 'A link between personal growth and cognitive processes', <strong key="e2">growth</strong>]
              ]}
            />
          </>
        )
      }
    ]
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'cognition',
    title: 'Cognition',
    items: [
      {
        id: 'k1',
        q: 'Fluid vs. crystallized intelligence — age trends and associated skills',
        from: 'L6 · L8',
        link: 'ch6',
        content: (
          <>
            <div className="grid md:grid-cols-2 gap-3">
              <div className="border-2 border-emerald-300 bg-emerald-50 rounded p-3">
                <div className="font-bold text-emerald-900">Crystallized — stable / improves ↑</div>
                <div className="text-sm text-emerald-950 mt-1">
                  Recalling <strong>facts and information from a stored base of knowledge</strong>, applied to new
                  situations. <strong>Skills:</strong> vocabulary, general knowledge, expertise, professional
                  judgment, wisdom.
                  <div className="mt-1"><strong>Her example:</strong> Jasmine has cooked for decades and no longer needs cookbooks.</div>
                </div>
              </div>
              <div className="border-2 border-red-300 bg-red-50 rounded p-3">
                <div className="font-bold text-red-900">Fluid — declines ↓</div>
                <div className="text-sm text-red-950 mt-1">
                  The ability to solve <strong>newly encountered problems based on logic and reason.</strong>
                  <strong> Skills:</strong> abstract reasoning, pattern detection, processing speed, working memory,
                  novel problem solving.
                  <div className="mt-1"><strong>Her example:</strong> Susan solves murder-mystery dinners before anyone else.</div>
                </div>
              </div>
            </div>
            <Callout kind="tip" title="Memory hook + the bigger table">
              <strong>Crystallized = crystallized in place</strong> (already formed). <strong>Fluid = flows to fit a
              new problem.</strong> The full declines/holds table: <strong>Declines</strong> — processing speed,
              episodic memory, executive functioning (working memory, inhibition, attention), fluid intelligence.
              <strong> Holds/improves</strong> — semantic memory, vocabulary, procedural memory, crystallized
              intelligence. The rule: <strong>what you DO declines; what you KNOW holds.</strong>
            </Callout>
            <Callout kind="info" title="Where it reappears">
              This distinction is the engine behind the <strong>creativity</strong> argument (L8): divergent-thinking
              tasks lean on fluid intelligence, so they penalize older adults, while creativity holds because it also
              draws on crystallized intelligence. It is also why <strong>wisdom</strong> can grow while reasoning speed
              falls.
            </Callout>
          </>
        )
      },
      {
        id: 'k2',
        q: 'Stroop task — what is it, what is it assessing?',
        from: 'L6',
        link: 'ch6',
        content: (
          <>
            <Callout kind="info" title="What it is">
              Named after <strong>John Ridley Stroop.</strong> The <strong>Stroop effect</strong>: it is difficult to
              name the <strong>ink color</strong> of a color word when there is a <strong>mismatch between ink and
              word</strong> — e.g. the word GREEN printed in red ink.
            </Callout>
            <Callout kind="danger" title="What it assesses — her exact slide line">
              <strong>"The Stroop test measures processing speed alongside cognitive inhibition and selective
              attention."</strong>
            </Callout>
            <Added title="Why it works, and the age pattern">
              Reading is automatic and faster than color naming, so the word interferes with the color. Naming the
              color requires <strong>inhibiting</strong> the automatic reading response — which is why it indexes
              <strong> executive functioning</strong> (inhibition is one of its three components, with working memory
              and attention). Older adults typically show a <strong>larger Stroop interference effect</strong> (the
              extra time on mismatched trials), which is the <strong>age complexity hypothesis</strong> in action: the
              age gap grows as the task gets harder.
              <p className="mt-1">
                Related tasks she used: the <strong>go/no-go task</strong> (response speed and the capacity NOT to
                respond — good for measuring impulsiveness) and the <strong>clock drawing test</strong>
                (executive + visuospatial, 4 points).
              </p>
            </Added>
          </>
        )
      }
    ]
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'disease',
    title: 'Dementia, Alzheimer’s & Parkinson’s',
    items: [
      {
        id: 'd1',
        q: 'What is dementia, Alzheimer\'s, Parkinson\'s — symptoms and the biology (e.g. what deficiencies)',
        from: 'L7',
        link: 'ch7',
        content: (
          <>
            <Table
              headers={['', 'What it is', 'Symptoms', 'Biology / deficiency']}
              rows={[
                [
                  <strong key="a">Dementia</strong>,
                  'UMBRELLA TERM for decline in cognitive abilities that interferes with daily functioning',
                  'Varies by cause',
                  '—'
                ],
                [
                  <strong key="b">Alzheimer’s</strong>,
                  'A SPECIFIC degenerative brain disease. 1 in 9 adults 65+ in America diagnosed',
                  'Loss of memory, language, problem-solving; difficulty concentrating; struggling to understand/express thoughts; confusion; apathy; poor judgment and impulsive behavior — plus SPATIAL components',
                  <span key="b2"><strong>Beta-amyloid accumulates OUTSIDE neurons</strong> (plaques); <strong>twisted strands of tau INSIDE neurons</strong> (tangles); neuron death and tissue damage; inflammation and atrophy. Treatments target <strong>acetylcholine</strong> (acetylcholinesterase inhibitors: donepezil, rivastigmine, galantamine) and <strong>glutamate</strong> (memantine)</span>
                ],
                [
                  <strong key="c">Parkinson’s</strong>,
                  'A disorder of the NERVOUS SYSTEM that affects MOVEMENT',
                  'Resting tremor, rigidity, slowness, stooped posture, masked face, reduced arm swing, shuffling short-stepped gait; fatigue and blood pressure changes',
                  <span key="c2"><strong>Brain cells stop making enough DOPAMINE.</strong> By the time symptoms appear, <strong>60–80%+ of dopamine-producing cells are lost.</strong> Also damage to cells making <strong>norepinephrine</strong> — explains fatigue and blood pressure changes</span>
                ],
                [
                  <strong key="e">Frontotemporal dementia</strong>,
                  'Group of brain disorders affecting the FRONTAL and TEMPORAL lobes',
                  'Behavior, personality and language changes; memory loss LESS prominent; frequently misdiagnosed as a psychiatric condition',
                  'Abnormal protein build-up like tau; 10–30% linked to genetic changes'
                ]
              ]}
            />
            <Callout kind="danger" title="The deficiency question she flags">
              <strong>Alzheimer's → acetylcholine</strong> (which is why AChE inhibitors slow its breakdown).
              <strong> Parkinson's → dopamine</strong> (plus norepinephrine). If she asks "what deficiencies,"
              those are the two answers.
            </Callout>
            <Callout kind="tip" title="Mnemonics">
              <strong>plAques = Amyloid, outside. Tangles = Tau, inside.</strong> Parkinson's cardinal motor symptoms:
              <strong> TRAP</strong> — Tremor at rest, Rigidity, Akinesia/bradykinesia, Postural instability.
              <strong> Three diseases, three proteins:</strong> Alzheimer's = amyloid + tau (memory first);
              Parkinson's = alpha-synuclein/Lewy bodies (movement first); FTD = tau and others (behavior first).
            </Callout>
            <Callout kind="info" title="Don’t forget the timing and the risk/protective lists">
              Molecular changes appear <strong>as early as two decades (~22 years) before symptoms</strong>, and
              <strong> sleep is protective</strong> (her annotation). <strong>Non-modifiable risk:</strong> age, genes,
              family history. <strong>Protective:</strong> healthy diet and exercise, remaining socially and
              cognitively active, more years of formal education ("cognitive reserve"), <strong>cataract
              surgery.</strong>
            </Callout>
          </>
        )
      }
    ]
  },

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'policy',
    title: 'Policy, Benefits & End of Life',
    items: [
      {
        id: 'y1',
        q: 'Social Security — problems currently/in the future; pros and cons of early vs. delaying',
        from: 'L4',
        link: 'ch4',
        content: (
          <>
            <p className="text-sm">
              Social Security is a <strong>government social insurance program funded by current workers not yet
              eligible for retirement</strong> (pay-as-you-go), paying <strong>retired workers, people with
              disabilities, and families/survivors of deceased workers.</strong> Payroll tax: <strong>6.2% employee +
              6.2% employer</strong> (12.4% self-employed); Medicare 1.45% each (2.9%).
            </p>
            <Callout kind="danger" title="The impending problem">
              Because it is pay-as-you-go, it depends on the ratio of workers to beneficiaries — which has fallen from
              about <strong>16 workers per beneficiary in 1950 to under 3 today</strong>, heading to ~2.3 by 2035.
              Causes: <strong>baby boomers retiring, longer life expectancy, falling birth rates</strong>, and a
              growing share of earnings above the <strong>wage cap</strong>. The retirement trust fund is projected to
              run out in the <strong>early 2030s</strong>, after which payroll taxes would cover only about
              <strong> 78% of scheduled benefits</strong> — a shortfall, not bankruptcy.
            </Callout>
            <p className="text-sm mt-2"><strong>Four reform options from her slide:</strong> ① raise the payroll tax ② raise or eliminate the wage cap ③ increase the full retirement age ④ reduce future benefits.</p>
            <p className="text-sm mt-3"><strong>Early vs. delayed claiming — pros and cons:</strong></p>
            <Table
              headers={['Claiming age', 'Benefit', 'Pros', 'Cons']}
              rows={[
                [<strong key="a">62 (earliest)</strong>, '~70% of full (~$1,400), PERMANENTLY reduced', 'Money sooner; necessary if health is poor, you cannot work, or you need income now; better total if you die younger', 'Permanently lower monthly benefit for life; earnings test withholds $1 per $2 above $24,480; lower survivor benefit'],
                [<strong key="b">67 (full)</strong>, '100% (~$2,000)', 'Highest lifetime total if you live to ~80 (~$312,000); no earnings test once reached', 'Must wait; forgoes five years of payments'],
                [<strong key="c">70 (delayed)</strong>, '~124% (~$2,480), PERMANENTLY increased', 'Highest lifetime total if you live to ~85 (~$446,400); larger survivor benefit; inflation-protected', 'Nothing received for 8 years; a bad bet if you die early; no additional credit after 70']
              ]}
            />
            <Callout kind="tip" title="The one-line trade-off">
              <strong>It depends on how long you live.</strong> Live to 80 → claiming at 67 wins. Live to 85 → waiting
              to 70 wins. Break-even: 67 beats 62 around <strong>age 79</strong>; 70 beats 67 around <strong>age
              82½</strong>. Equity note: life expectancy differs by income and occupation, so "just wait until 70"
              is not neutral advice.
            </Callout>
          </>
        )
      },
      {
        id: 'y2',
        q: 'Hospice care — what is the main goal, and how does it differ from palliative care?',
        from: 'L13 (guest)',
        link: 'ch13',
        content: (
          <>
            <Callout kind="danger" title="Main goal of hospice">
              <strong>Comfort and quality of life — not cure.</strong> "Don't count the days. Make the days count."
              Hospice is about <strong>living as well as you can for as long as you live</strong>, and it provides
              <strong> holistic care</strong>: physical, emotional, spiritual and social needs of the patient
              <strong> AND their support system.</strong>
            </Callout>
            <Table
              headers={['', 'Palliative care', 'Hospice care']}
              rows={[
                ['Definition', 'A comprehensive approach to improving quality of life for people living with serious or potentially life-limiting illness', 'A SPECIALIZED TYPE of palliative care for incurable illness or multiple illnesses with a life expectancy of SIX MONTHS OR LESS'],
                ['Prognosis', 'Any stage of a life-limiting illness', 'Six months or less'],
                ['Curative treatment', <strong key="a">Given ALONGSIDE active/curative treatment</strong>, <strong key="b">No longer seeking aggressive curative treatment</strong>],
                ['Goals of care', 'May be unclear; complicated acute symptom management', 'Established goals of COMFORT care; repeated hospitalizations']
              ]}
            />
            <Callout kind="tip" title="The relationship — say this explicitly">
              <strong>Hospice IS palliative care — a subset, not an alternative.</strong> All hospice is palliative;
              not all palliative care is hospice. Both help with understanding the illness, comfort and well-being,
              pain and symptom management, decisions about care, and emotional/spiritual support.
            </Callout>
            <Callout kind="info" title="Facts that make good essay detail">
              Eligibility: <strong>two physicians certify ≤6 months</strong>, eligible for <strong>Medicare Part
              A</strong>, signs a Hospice Election Statement, Medicare-approved program. <strong>Hospice is not a
              place</strong> — it goes wherever the patient is. <strong>People in hospice tend to live LONGER than
              predicted.</strong> <strong>Bereavement support for at least 13 months.</strong> Not covered: curative
              treatment and <strong>room and board.</strong>
            </Callout>
          </>
        )
      },
      {
        id: 'y3',
        q: 'Medicare vs. Medicaid — differences between A, B, Advantage, and A & B',
        from: 'L4',
        link: 'ch4',
        content: (
          <>
            <Table
              headers={['Part', 'Her label', 'Covers']}
              rows={[
                [<strong key="a">Part A</strong>, <em key="a2">Hospital insurance</em>, 'Inpatient care in hospitals and skilled nursing facilities; some home health care and hospice care'],
                [<strong key="b">Part B</strong>, <em key="b2">Medical insurance</em>, 'Services from doctors and other providers, outpatient care, home health, durable medical equipment, some preventive services. ~$202/month automatically deducted'],
                [<strong key="c">A &amp; B together</strong>, <em key="c2">"Original Medicare"</em>, <strong key="c3">Social Security enrolls you in Original Medicare (Part A &amp; Part B)</strong>],
                [<strong key="d">Medicare Advantage (Part C)</strong>, <em key="d2">A &amp; B + additional benefits</em>, 'Prescription drugs plus vision, hearing and dental. Subsidized by the federal government; "pay a little more for these"'],
                [<strong key="e">Part D</strong>, <em key="e2">Prescription drug coverage</em>, 'Drugs']
              ]}
            />
            <Callout kind="danger" title="Medicare vs. Medicaid — she stressed “NOT to be confused”">
              <Table
                headers={['', 'Medicare', 'Medicaid']}
                rows={[
                  ['Basis', 'AGE (65+) or disability', 'LOW INCOME and assets'],
                  ['Run by', 'Federal government', 'Federal + state jointly'],
                  ['Long-term nursing home care', 'Only short-term skilled care after a hospital stay', <strong key="z">YES — the main payer</strong>]
                ]}
              />
              <p className="mt-2"><strong>Medi<em>CARE</em> = care for people 65+. Medic<em>AID</em> = aid for low income.</strong> People who qualify for both are "dual eligibles."</p>
            </Callout>
            <Callout kind="tip" title="Mnemonic">
              <strong>A</strong> = Admitted (hospital) · <strong>B</strong> = Basic doctor visits ·
              <strong> C</strong> = Combo (A + B + extras) · <strong>D</strong> = Drugs.
            </Callout>
          </>
        )
      },
      {
        id: 'y4',
        q: 'Elder scams',
        from: 'L11',
        link: 'ch11',
        content: (
          <>
            <p className="text-sm"><strong>Common scams on her slide:</strong> lottery scams, grandparent scams, romance scams, IRS imposter scams, tech support scams, securities fraud, health care fraud.</p>
            <Callout kind="danger" title="The numbers (her slide left these blank — FBI 2023 Elder Fraud Report)">
              <strong>Over $3.4 billion in losses</strong> · <strong>over 101,000 victims aged 60+</strong> ·
              average loss <strong>$33,915</strong>. Costliest: <strong>investment fraud</strong> (&gt;$1.2B).
              Most reported: <strong>tech support fraud.</strong>
            </Callout>
            <Callout kind="info" title="Elder mistreatment — the five types">
              <strong>Physical abuse · psychological abuse · financial exploitation · neglect · sexual abuse.</strong>
              Older adults in <strong>rural settings, particularly those with psychiatric diagnoses</strong>, are more
              likely to be targets.
            </Callout>
            <Added title="Why older adults are targeted — good essay material">
              <strong>Assets</strong> (savings, home equity, good credit) · <strong>social isolation</strong> exploited
              by romance and grandparent scams · the <strong>positivity effect</strong> and greater trust reducing
              suspicion · <strong>executive-function decline</strong> affecting financial decisions (often an early
              dementia sign) · <strong>shame and fear of losing independence</strong> suppressing reports, because
              victims fear it becomes evidence they can no longer manage their affairs — which loops back to
              guardianship.
            </Added>
          </>
        )
      }
    ]
  }
];

// Her sheet: "Be able to apply some concepts in an essay format… Integrate course material,
// apply ideas as needed, and explain fully." These are the four most likely essay prompts.
export const essayPrep = [
  {
    id: 'e1',
    prompt: 'Explain the importance of having a positive perception of aging. Integrate research evidence and connect it to ageism.',
    build: [
      'Open with the claim: positive self-perceptions of aging are associated with greater longevity.',
      'Evidence: Levy, Slade, Kunkel & Kasl (2002) — 7.5 years longer life; 660 adults over 23 years; held after controlling for age, sex, SES, loneliness and health.',
      'Mechanisms: behavioral (investing in health), psychological (will to live, resilience), physiological (cardiovascular stress reactivity); stereotype embodiment.',
      'Scale it up: Chang et al. (2020) — 95.5% of 422 studies linked ageism to worse health, 7M+ people, 45 countries, 11 health domains, "including ageism in the therapy room."',
      'Close by connecting to interventions: ASA language guidance, Disrupt Aging imagery, rejecting "anti-aging" — these shape the self-perceptions that predict lifespan.'
    ]
  },
  {
    id: 'e2',
    prompt: 'Why are community and social relationships important in older adulthood? Use theory and research.',
    build: [
      'Theory first: socioemotional selectivity theory — quantity of networks declines but quality persists, because perceived limited time shifts priorities toward emotionally meaningful ties.',
      'Health evidence: Holt-Lunstad et al. (2010) — no friends or poor-quality friendships tied to 2× premature death risk across 308,849 participants.',
      'Mechanisms: lower blood pressure talking to a friend (Holt-Lunstad 2007); less heart rate reactivity with a friend during a stressful task (Kamarck 1990).',
      'Specific benefits of a confidant: life satisfaction (Powdthavee 2008), mental health (E. D. Hall 2020), episodic memory preservation (Sharifian 2020) — and note these were NOT found for family relationships, because friendships are chosen and voluntary.',
      'Add weak ties: Sandstrom & Dunn (2014) — more weak-tie interaction, more happiness; weak ties are also the pipeline to new close friendships once school and work no longer supply them.',
      'Connect outward: social isolation is a dementia risk factor and "remaining socially and cognitively active" is protective (L7); isolation is a mental-disorder risk factor (L11).'
    ]
  },
  {
    id: 'e3',
    prompt: 'Compare hospice and palliative care. What is hospice\'s main goal, and what makes a "good death"?',
    build: [
      'Define palliative care: comprehensive approach to quality of life for serious or potentially life-limiting illness, given at any stage and alongside curative treatment.',
      'Define hospice: a specialized TYPE of palliative care — prognosis of six months or less, no longer seeking aggressive curative treatment, goals of comfort care. State clearly that hospice is a subset.',
      'Main goal: comfort and quality of life, not cure — "Don\'t count the days. Make the days count." Holistic care of the patient AND their support system.',
      'Add correcting detail: hospice is not a place; patients tend to live longer than predicted; Medicare Part A benefit with two-physician certification; 13 months of bereavement support.',
      'Good death (IOM 1997): "free from avoidable distress and suffering for patient, family, and caregivers, in general accord with the patient\'s and family\'s wishes, and reasonably consistent with clinical, cultural, and ethical standards." Top three themes: preferences for the dying process (94%), pain-free status (81%), emotional well-being (64%).',
      'Interpretation worth adding: the top theme is autonomy/control, not pain — which is why advance directives and a health care proxy matter.'
    ]
  },
  {
    id: 'e4',
    prompt: 'How is creativity (or wisdom) understood in older adulthood, and why do standard measures mislead us?',
    build: [
      'Define: imagination = mentalizing concepts impossible or probable but not yet realized; creativity = the process harnessing imagination in which these are made.',
      'The claim: creativity remains stable in later life but CHANGES FORM. It holds because it draws on crystallized intelligence, wisdom, expertise and life experience, which increase across adulthood.',
      'The measurement problem: divergent thinking (Alternate Uses Task) is the standard proxy, but it depends on fluid intelligence and processing speed, which decline — "over-relied on in our measures/tasks, penalizing older adults." So low scores may reflect the tool, not less creativity.',
      'The alternative: the four types — eminent creativity, creative potential and processes, everyday creativity, creative proactivity — and "the process of creating is more important than producing a novel product." Literature shift: youth = novel products compared to others; older adulthood = valued activities without a product, emphasis on self.',
      'If the prompt is wisdom instead: age ≠ wisdom. "Age gives us opportunities for experience. It does not automatically give us wisdom" — it depends on integrating experiences reflectively (Baltes & Staudinger, 2000). Cite Baltes (expertise, five components), Erikson (death), Meacham (fallibility), Labouvie-Vief (growth). Note that empathy and understanding may matter more than age or experience, which is how younger adults can be wise.'
    ]
  }
];
