// Lecture modules, in course order.
// Each lecture exports: { id, quiz, lectureNo, date, title, subtitle, blocks[], keyReview{}, questions[] }
// Optional: sourceNote (string) and addedLegend (true) to explain "Added — not in slides" boxes.
//
// TO ADD A NEW LECTURE (e.g. for Quiz 3):
//   1. Create src/chapters/L6_<slug>.jsx following the same shape.
//   2. Import it below and add it to the array.
//   3. Set its `quiz` field (e.g. quiz: 3) - the sidebar groups by that automatically.
//   4. Add a practice exam in src/data/exam_quiz3.js and register it in src/data/exams.js.
//   5. Flip `ready: true` (and add `focus`) for that quiz in src/data/quizzes.js.

import L1 from '../chapters/L1_adult_development.jsx';
import L2 from '../chapters/L2_personality.jsx';
import L3 from '../chapters/L3_ageism_media.jsx';
import L4 from '../chapters/L4_national_policy.jsx';
import L5 from '../chapters/L5_state_global_policy.jsx';
import L6 from '../chapters/L6_cognitive_changes.jsx';
import L7 from '../chapters/L7_dementia.jsx';
import L8 from '../chapters/L8_creativity.jsx';
import L9 from '../chapters/L9_selfexpression_wisdom.jsx';
import L10 from '../chapters/L10_friendships_relationships.jsx';
import L11 from '../chapters/L11_mental_health.jsx';
import L12 from '../chapters/L12_longevity_physical.jsx';
import L13 from '../chapters/L13_hospice.jsx';
import L14 from '../chapters/L14_old_not_diagnosis.jsx';

export const chapters = [L1, L2, L3, L4, L5, L6, L7, L8, L9, L10, L11, L12, L13, L14];
