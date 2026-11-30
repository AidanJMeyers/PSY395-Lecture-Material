import React, { useEffect, useMemo, useState } from 'react';
import { finalSections, essayPrep, finalInfo } from '../data/finalReview.jsx';
import { storage } from '../storage';

const KEY = (id) => `studyguide:final:item:${id}`;
const NOTE = (id) => `studyguide:final:item:${id}:comment`;

const allItems = finalSections.flatMap((s) => s.items.map((it) => ({ ...it, section: s.title })));

function Item({ item, state, onState, onNavigate, collapsed, onToggleCollapse }) {
  const status = state?.status || null;
  const [note, setNote] = useState(state?.note ?? '');
  const [noteOpen, setNoteOpen] = useState(!!state?.note);

  useEffect(() => { setNote(state?.note ?? ''); }, [state?.note]);

  const ring =
    status === 'solid' ? 'border-emerald-400 bg-emerald-50/40'
    : status === 'shaky' ? 'border-amber-400 bg-amber-50/40'
    : 'border-slate-200 bg-white';

  return (
    <div className={`border-2 rounded-xl overflow-hidden transition ${ring} print:break-inside-avoid`}>
      <div className="flex items-start gap-3 p-4">
        <button
          onClick={onToggleCollapse}
          className="shrink-0 mt-0.5 w-6 h-6 rounded border border-slate-300 bg-white text-slate-500 text-xs font-bold hover:bg-slate-100 print:hidden"
          aria-label={collapsed ? 'Expand' : 'Collapse'}
        >
          {collapsed ? '+' : '–'}
        </button>
        <div className="flex-1 min-w-0">
          <div className="font-bold text-slate-900 leading-snug">{item.q}</div>
          <div className="flex flex-wrap items-center gap-2 mt-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
              {item.from}
            </span>
            {item.link && (
              <button
                onClick={() => onNavigate(item.link)}
                className="text-[10px] font-semibold px-2 py-0.5 rounded bg-sky-100 text-sky-800 hover:bg-sky-200 print:hidden"
              >
                Open the lecture →
              </button>
            )}
          </div>
        </div>
        <div className="shrink-0 flex gap-1 print:hidden">
          <button
            onClick={() => onState({ status: status === 'solid' ? null : 'solid' })}
            className={`px-2 py-1 rounded text-[11px] font-bold ${
              status === 'solid' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500 hover:bg-emerald-100'
            }`}
            title="I know this"
          >
            ✓ Know it
          </button>
          <button
            onClick={() => onState({ status: status === 'shaky' ? null : 'shaky' })}
            className={`px-2 py-1 rounded text-[11px] font-bold ${
              status === 'shaky' ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-500 hover:bg-amber-100'
            }`}
            title="Come back to this"
          >
            ? Shaky
          </button>
        </div>
      </div>

      {!collapsed && (
        <div className="px-4 pb-4 pt-0">
          <div className="border-t border-slate-200 pt-3 text-slate-800 [&_p]:text-sm [&_li]:text-sm">
            {item.content}
          </div>

          <div className="mt-3 print:hidden">
            {noteOpen ? (
              <div>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  onBlur={() => onState({ note })}
                  rows={2}
                  placeholder="Your own note on this item — collects in Review Later."
                  className="w-full text-sm border border-slate-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-sky-300"
                />
              </div>
            ) : (
              <button
                onClick={() => setNoteOpen(true)}
                className="text-xs font-semibold text-slate-500 hover:text-sky-700"
              >
                + Add a note
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function FinalReviewView({ onNavigate }) {
  const [states, setStates] = useState({});
  const [collapsed, setCollapsed] = useState({});
  const [filter, setFilter] = useState('all'); // all | todo | shaky
  const [activeSection, setActiveSection] = useState(null);

  useEffect(() => {
    (async () => {
      const next = {};
      await Promise.all(allItems.map(async (it) => {
        const [status, note] = await Promise.all([storage.get(KEY(it.id)), storage.get(NOTE(it.id))]);
        if (status || note) next[it.id] = { status: status || null, note: note || '' };
      }));
      setStates(next);
    })();
  }, []);

  const setItemState = (id, patch) => {
    setStates((prev) => {
      const merged = { ...(prev[id] || {}), ...patch };
      if ('status' in patch) {
        if (patch.status) storage.set(KEY(id), patch.status);
        else storage.remove(KEY(id));
      }
      if ('note' in patch) {
        if (patch.note && patch.note.trim()) storage.set(NOTE(id), patch.note);
        else storage.remove(NOTE(id));
      }
      return { ...prev, [id]: merged };
    });
  };

  const counts = useMemo(() => {
    let solid = 0, shaky = 0;
    allItems.forEach((it) => {
      const s = states[it.id]?.status;
      if (s === 'solid') solid += 1;
      else if (s === 'shaky') shaky += 1;
    });
    return { solid, shaky, total: allItems.length, todo: allItems.length - solid - shaky };
  }, [states]);

  const pct = counts.total ? Math.round((counts.solid / counts.total) * 100) : 0;

  const visible = (it) => {
    const s = states[it.id]?.status;
    if (filter === 'todo') return s !== 'solid';
    if (filter === 'shaky') return s === 'shaky';
    return true;
  };

  const jump = (sectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(`fr-${sectionId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const collapseAll = () => {
    const next = {};
    allItems.forEach((it) => { next[it.id] = true; });
    setCollapsed(next);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* ── Header ───────────────────────────────────────── */}
      <div className="bg-gradient-to-r from-indigo-700 via-violet-700 to-fuchsia-700 text-white rounded-2xl p-7 shadow print:bg-white print:text-black">
        <div className="text-xs uppercase tracking-widest text-indigo-100 font-bold print:text-slate-600">
          Comprehensive study page · built from her review sheet
        </div>
        <h1 className="text-3xl font-bold mt-1">Final Exam Review</h1>
        <p className="text-indigo-50 mt-2 text-sm max-w-3xl print:text-slate-700">
          Every line of Dr. Held’s <em>Aging Final Review</em> sheet, in her order, answered from the lecture slides,
          her in-class annotations and the two uploaded guest lectures. Mark each item <strong>Know it</strong> or
          <strong> Shaky</strong> — it saves in this browser, and your notes collect in Review Later.
        </p>
        <div className="flex flex-wrap gap-6 mt-5">
          <div><div className="text-2xl font-bold">{finalInfo.date.split('·')[0].trim()}</div><div className="text-xs text-indigo-100 print:text-slate-600">exam date</div></div>
          <div><div className="text-2xl font-bold">{finalInfo.format.split('·')[0].trim()}</div><div className="text-xs text-indigo-100 print:text-slate-600">{finalInfo.format.split('·')[1]?.trim()}</div></div>
          <div><div className="text-2xl font-bold">{counts.total}</div><div className="text-xs text-indigo-100 print:text-slate-600">review items</div></div>
          <div><div className="text-2xl font-bold">{pct}%</div><div className="text-xs text-indigo-100 print:text-slate-600">marked known</div></div>
        </div>
      </div>

      <div className="mt-3 text-xs text-slate-600 bg-amber-50 border border-amber-200 rounded-lg p-3">
        <strong>From her sheet:</strong> {finalInfo.note}
      </div>

      {/* ── Controls ─────────────────────────────────────── */}
      <div className="mt-5 flex flex-wrap items-center gap-2 print:hidden">
        <div className="flex rounded-lg overflow-hidden border border-slate-300">
          {[
            ['all', `All ${counts.total}`],
            ['todo', `Not yet known ${counts.todo + counts.shaky}`],
            ['shaky', `Shaky ${counts.shaky}`]
          ].map(([v, label]) => (
            <button
              key={v}
              onClick={() => setFilter(v)}
              className={`px-3 py-1.5 text-xs font-semibold ${
                filter === v ? 'bg-slate-800 text-white' : 'bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <button onClick={collapseAll} className="px-3 py-1.5 text-xs font-semibold bg-white border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-100">
          Collapse all (self-quiz mode)
        </button>
        <button onClick={() => setCollapsed({})} className="px-3 py-1.5 text-xs font-semibold bg-white border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-100">
          Expand all
        </button>
        <button onClick={() => window.print()} className="px-3 py-1.5 text-xs font-semibold bg-white border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-100">
          🖨 Print
        </button>
      </div>

      {/* ── Section jump bar ─────────────────────────────── */}
      <div className="mt-3 flex flex-wrap gap-1.5 print:hidden">
        {finalSections.map((s) => {
          const done = s.items.filter((it) => states[it.id]?.status === 'solid').length;
          return (
            <button
              key={s.id}
              onClick={() => jump(s.id)}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition ${
                activeSection === s.id
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : done === s.items.length
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-100'
              }`}
            >
              {s.title} <span className="opacity-60">{done}/{s.items.length}</span>
            </button>
          );
        })}
        <button
          onClick={() => jump('essays')}
          className="px-2.5 py-1 rounded-full text-xs font-semibold border bg-violet-50 text-violet-800 border-violet-300 hover:bg-violet-100"
        >
          ✍️ Essay prep
        </button>
      </div>

      {/* ── Sections ─────────────────────────────────────── */}
      {finalSections.map((s, si) => {
        const items = s.items.filter(visible);
        if (!items.length) return null;
        return (
          <section key={s.id} id={`fr-${s.id}`} className="mt-8 scroll-mt-4">
            <div className="flex items-baseline gap-3 border-b-2 border-slate-800 pb-1.5 mb-4">
              <span className="text-2xl font-bold text-slate-300">{String(si + 1).padStart(2, '0')}</span>
              <h2 className="text-xl font-bold text-slate-900">{s.title}</h2>
              <span className="text-xs text-slate-500 ml-auto">{s.items.length} item{s.items.length === 1 ? '' : 's'}</span>
            </div>
            <div className="space-y-3">
              {items.map((it) => (
                <Item
                  key={it.id}
                  item={it}
                  state={states[it.id]}
                  onState={(patch) => setItemState(it.id, patch)}
                  onNavigate={onNavigate}
                  collapsed={!!collapsed[it.id]}
                  onToggleCollapse={() => setCollapsed((c) => ({ ...c, [it.id]: !c[it.id] }))}
                />
              ))}
            </div>
          </section>
        );
      })}

      {/* ── Essay prep ───────────────────────────────────── */}
      <section id="fr-essays" className="mt-10 scroll-mt-4">
        <div className="flex items-baseline gap-3 border-b-2 border-violet-700 pb-1.5 mb-2">
          <span className="text-2xl font-bold text-violet-300">✍️</span>
          <h2 className="text-xl font-bold text-violet-900">Essay prep — 4 short answer essays</h2>
        </div>
        <p className="text-sm text-slate-600 mb-4">
          Her sheet: <em>“Be able to apply some concepts in an essay format… Integrate course material, apply ideas as
          needed, and explain fully.”</em> These are the four prompts her review sheet points at most directly. Each one
          gives you a build order — open with the claim, then evidence, then mechanism, then the connection outward.
          <strong> Name the researcher and the number</strong> wherever you can; that is what separates a full-credit
          answer from a summary.
        </p>
        <div className="space-y-4">
          {essayPrep.map((e, i) => (
            <div key={e.id} className="border-2 border-violet-200 bg-violet-50/40 rounded-xl p-4 print:break-inside-avoid">
              <div className="flex items-start gap-3">
                <span className="shrink-0 w-7 h-7 rounded-full bg-violet-700 text-white font-bold text-sm flex items-center justify-center">
                  {i + 1}
                </span>
                <div className="font-bold text-violet-950 leading-snug">{e.prompt}</div>
              </div>
              <ol className="mt-3 ml-10 space-y-1.5 list-decimal">
                {e.build.map((b, bi) => (
                  <li key={bi} className="text-sm text-slate-800">{b}</li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-8 bg-slate-900 text-slate-200 rounded-xl p-5 print:hidden">
        <h3 className="font-bold text-white">How to use this page in the last week</h3>
        <ol className="mt-2 space-y-1.5 text-sm list-decimal ml-5">
          <li><strong>Pass 1 — read everything.</strong> Expand all, read each item, mark <em>Know it</em> or <em>Shaky</em> honestly.</li>
          <li><strong>Pass 2 — self-quiz.</strong> Hit <em>Collapse all</em>, read only the question line, answer out loud, then expand to check.</li>
          <li><strong>Pass 3 — the gap list.</strong> Filter to <em>Not yet known</em>; that is your whole remaining job.</li>
          <li><strong>Pass 4 — the exam.</strong> Take the final practice exam closed-book, then read its answer key.</li>
          <li><strong>Pass 5 — essays.</strong> Write one of the four essay prompts from memory and compare it to the build order above.</li>
        </ol>
      </div>
    </div>
  );
}
