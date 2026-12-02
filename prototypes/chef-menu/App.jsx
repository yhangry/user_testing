import { useEffect, useRef, useState } from 'react';
import Logo from '@shared/Logo';
import { CUIS, PROFILE_CUIS, COURSE_OF, toDish, pool, fits, DIET, DIET_LABEL, FIRE_SPICE, ORDER, tidyTalk, parseBrief, suggestFor } from './ai';
import './styles.css';

// Style strings are pasted straight from the design file. This turns them into React styles.
const cache = {};
const s = (css) =>
    (cache[css] ||= Object.fromEntries(
        css.split(';').filter((d) => d.trim()).map((d) => {
            const i = d.indexOf(':');
            const k = d.slice(0, i).trim();
            return [k.startsWith('--') ? k : k.replace(/-(\w)/g, (_, c) => c.toUpperCase()), d.slice(i + 1).trim()];
        }),
    ));

const PAGE = 'flex-grow: 1; min-height: 0; overflow-y: auto; padding: 28px 20px 20px; display: flex; flex-direction: column; gap: 20px';
const H1 = 'margin: 0; font-size: 28px; line-height: 1.268; font-weight: 700';
const SUB = 'margin: 0; font-size: 16px; line-height: 1.45; color: #40495C';
const FOOT = 'flex: none; padding: 16px 20px 14px; border-top: 1px solid #E6E9F0; display: flex; align-items: center; justify-content: space-between; gap: 12px; background: #FFFFFF';
const BACK = "flex: none; display: flex; align-items: center; gap: 6px; height: 48px; border: none; background: none; padding: 0; font: 700 14px 'DM Sans', sans-serif; color: #1D1D35; cursor: pointer";
const CTA = "height: 48px; padding: 0 20px; border: none; border-radius: 8px; background: #F95738; display: flex; align-items: center; font: 700 16px 'DM Sans', sans-serif; color: #FFFFFF; cursor: pointer";
const LABEL = 'display: flex; flex-direction: column; gap: 6px; font-size: 16px; font-weight: 500; color: #40495C';
const FIELD = 'font-size: 16px; font-weight: 500; color: #40495C';
const INPUT = "height: 48px; box-sizing: border-box; border: 1px solid #CED3DB; border-radius: 8px; padding: 0 14px; font: 400 16px 'DM Sans', sans-serif; color: #101828; outline: none; width: 100%";
const DARK = "height: 40px; padding: 0 16px; border: none; border-radius: 8px; background: #1D1D35; color: #FFFFFF; font: 700 14px 'DM Sans', sans-serif; cursor: pointer";
const LINK = "border: none; background: none; padding: 0; font: 700 14px 'DM Sans', sans-serif; color: #646C7A; text-decoration: underline; cursor: pointer";
const SMALL = "flex: none; height: 32px; padding: 0 12px; border-radius: 8px; border: 1px solid #CED3DB; background: #FFFFFF; display: inline-flex; align-items: center; font: 700 13px 'DM Sans', sans-serif; color: #1D1D35; cursor: pointer";
const ICON_BTN = 'width: 36px; height: 36px; flex: none; border: none; background: none; border-radius: 8px; display: flex; align-items: center; justify-content: center; padding: 0; cursor: pointer';
const CHIP_ON = "height: 36px; padding: 0 12px; border-radius: 100px; border: 1px solid #04A777; background: #E9F7F0; color: #04A777; font: 700 14px 'DM Sans', sans-serif; cursor: pointer";
const CHIP_OFF = "height: 36px; padding: 0 12px; border-radius: 100px; border: 1px solid #CED3DB; background: #FFFFFF; color: #1D1D35; font: 500 14px 'DM Sans', sans-serif; cursor: pointer";
const SUG_CHIP = "height: 36px; padding: 0 12px; border-radius: 100px; border: 1px dashed #5A35C0; background: #FFFFFF; color: #5A35C0; font: 500 14px 'DM Sans', sans-serif; cursor: pointer";
const PICK_ON = "height: 36px; padding: 0 12px; border-radius: 100px; border: 1px solid #5A35C0; background: #F2EFFB; color: #5A35C0; font: 700 14px 'DM Sans', sans-serif; cursor: pointer";
const CHIPS = 'display: flex; gap: 6px; flex-wrap: wrap';
const PILL = 'background: #E9F7F0; color: #04A777; border-radius: 100px; padding: 2px 8px; font-size: 12px; font-weight: 700';
const OPT = "position: relative; width: 100%; box-sizing: border-box; min-height: 64px; border: 1px solid #CED3DB; border-radius: 12px; padding: 12px 14px; display: flex; align-items: center; gap: 12px; background: #FFFFFF; text-align: left; font-family: 'DM Sans', sans-serif; color: #1D1D35; cursor: pointer";

const Svg = ({ size = 24, children, ...p }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#1D1D35" strokeWidth="2" aria-hidden="true" {...p}>
        {children}
    </svg>
);
const Pencil = ({ size = 16 }) => <Svg size={size} stroke="#646C7A" style={{ flex: 'none' }}><path d="M4 20h4L19 9l-4-4L4 16z" /></Svg>;
const Spark = ({ size }) => <Svg size={size} fill="#5A35C0" stroke="none" style={{ flex: 'none' }}><path d="M12 2l2.2 6.1L20.5 10l-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-1.9z" /></Svg>;
const Mic = (p) => <Svg {...p}><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0014 0M12 18v3" /></Svg>;
const UploadIcon = () => <Svg style={{ flex: 'none' }}><path d="M12 16V4M7 9l5-5 5 5M5 20h14" /></Svg>;
const DocIcon = () => <Svg style={{ flex: 'none' }}><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></Svg>;
const Tick = (p) => <Svg strokeLinecap="round" strokeLinejoin="round" stroke="#FFFFFF" {...p}><path d="M5 12l5 5 9-10" /></Svg>;

const Foot = ({ back, backLabel = 'Back', children }) => (
    <div style={{ ...s(FOOT), ...(!back && { justifyContent: 'flex-end' }) }}>
        {back && <button type="button" onClick={back} aria-label="Back" style={s(BACK)}><Svg size={18}><path d="M15 6l-6 6 6 6" /></Svg><span>{backLabel}</span></button>}
        <div style={s('display: flex; align-items: center; gap: 16px')}>{children}</div>
    </div>
);
const Cta = ({ children, ...p }) => <button type="button" className="cta" style={s(CTA)} {...p}>{children}</button>;

const without = (a, i) => a.filter((_, k) => k !== i);
const insert = (a, i, x) => [...a.slice(0, i), x, ...a.slice(i)];
// Older iPhones can't run one of the patterns in tidyTalk. Fall back to the text as typed.
const tidy = (t) => { try { return tidyTalk(t); } catch { return String(t || '').trim(); } };

// Dietary tags we guessed sit in g (suggested) until the chef taps them; tags holds confirmed ones
const norm = (d) => (d.tq ? { ...d, g: d.tags.slice(), tags: [], tq: false } : { g: [], ...d });
const normAll = (courses) => courses.map((c) => ({ ...c, dishes: c.dishes.map(norm) }));

// Every route hands the editor a fresh menu, plus what to suggest from
const seed = (courses, title, cuis, extra = {}) => ({
    courses: ORDER(courses), title, cuis, menuDiet: extra.menuDiet || [], sources: extra.sources || [], fromAi: !!extra.fromAi, noSwap: !!extra.noSwap,
    binned: {}, edit: null, dish: null, ruleOpen: null, sugOpen: null, sugPage: {}, last: null, mdOpen: false, editTitle: false,
});
// Upload and camera bring in the chef's own menu, so no Swap on its dishes
const scanSeed = () => seed(JSON.parse(JSON.stringify(FIRE_SPICE)), 'Fire & Spice Dinner', ['wa'], { noSwap: true });
const fresh = () => ({
    screen: 'start', toast: null, upOpen: false, upView: 'list', src: 'start', readMode: 'scan', snaps: 1,
    talk: { text: '', rec: 'idle', ms: 0, view: 'edit' },
    brCuis: ['West African', 'Modern European'], brStyle: null, brCourses: ['s', 'm', 'd'],
    ed: seed(JSON.parse(JSON.stringify(FIRE_SPICE)), 'Fire & Spice Dinner', PROFILE_CUIS),
});

function Start({ set, go }) {
    const Tile = ({ onClick, title, text, violet, children }) => (
        <button type="button" className="tile" onClick={onClick} style={{ ...s('border: 1px solid #CED3DB; background: #FFFFFF; border-radius: 16px; padding: 16px; display: flex; flex-direction: column; gap: 10px; min-height: 132px; box-sizing: border-box; text-align: left; color: #1D1D35; cursor: pointer'), ...(violet && { borderColor: '#F2EFFB', background: '#F2EFFB' }) }}>
            {children}
            <b style={s('font-size: 16px; line-height: 1.25')}>{title}</b>
            <span style={s('font-size: 13.9px; line-height: 1.4; color: #646C7A')}>{text}</span>
        </button>
    );
    return (
        <div style={s(PAGE)}>
            <h1 style={s(H1)}>Add a menu</h1>
            <div style={s('display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px')}>
                <Tile onClick={() => set({ upOpen: true, upView: 'list' })} title="Upload" text="A document or a photo"><Svg><path d="M12 16V4M7 9l5-5 5 5M5 20h14" /></Svg></Tile>
                <Tile onClick={() => go('snap')} title="Take a picture" text="Of your notes, a printed menu, or laptop screen"><Svg><rect x="3" y="6" width="18" height="14" rx="3" /><circle cx="12" cy="13" r="3.5" /><path d="M8 6l1.5-2h5L16 6" /></Svg></Tile>
                <Tile onClick={() => go('talk')} title="Type or talk it" text="Tell us the dishes, we'll lay it out"><Mic /></Tile>
                <Tile onClick={() => go('create')} title="Help me create one" text="Based on your existing profile" violet><Spark /></Tile>
            </div>
        </div>
    );
}

// Bottom sheet on the first screen: pick a file from the device, or a (fake) Google Doc
function UploadSheet({ st, set, go }) {
    const done = () => go('read', { src: 'start', readMode: 'scan', ed: scanSeed() });
    const two = 'display: flex; flex-direction: column; gap: 2px';
    const meta = 'font-size: 13.9px; color: #646C7A';
    return (
        <div style={s('position: absolute; inset: 0; z-index: 40; display: flex; flex-direction: column')}>
            <button type="button" aria-label="Close" className="scrim" onClick={() => set({ upOpen: false })} style={s('flex-grow: 1; border: none; padding: 0; background: rgba(16,24,40,0.45); cursor: pointer')} />
            <div role="dialog" aria-label="Upload your menu" className="sheet" style={s('background: #FFFFFF; border-radius: 16px 16px 0 0; padding: 12px 20px 28px; display: flex; flex-direction: column; gap: 14px')}>
                <span style={s('width: 36px; height: 4px; border-radius: 4px; background: #CED3DB; align-self: center')} />
                {st.upView === 'list' ? (
                    <>
                        <h2 style={s('margin: 0; font-size: 20px; line-height: 1.268; font-weight: 700')}>Upload your menu</h2>
                        <label className="opt" style={s(OPT)}>
                            <input type="file" accept=".pdf,.doc,.docx,image/*" onChange={(e) => e.target.files[0] && done()} style={s('position: absolute; width: 1px; height: 1px; opacity: 0; overflow: hidden; pointer-events: none')} />
                            <UploadIcon /><span style={s(two)}><b style={s('font-size: 16px')}>From your device</b><span style={s(meta)}>PDF, Word doc or a photo</span></span>
                        </label>
                        <button type="button" className="opt" onClick={() => set({ upView: 'docs' })} style={s(OPT)}>
                            <DocIcon /><span style={{ ...s(two), flexGrow: 1 }}><b style={s('font-size: 16px')}>From Google Docs</b><span style={s(meta)}>Pick a doc from your Drive</span></span>
                            <Svg size={18} stroke="#646C7A" style={{ flex: 'none' }}><path d="M9 6l6 6-6 6" /></Svg>
                        </button>
                    </>
                ) : (
                    <>
                        <div style={s('display: flex; align-items: center; gap: 4px')}>
                            <button type="button" aria-label="Back to upload options" onClick={() => set({ upView: 'list' })} style={s('width: 36px; height: 36px; margin-left: -8px; border: none; background: none; padding: 0; display: flex; align-items: center; justify-content: center; cursor: pointer')}><Svg size={20}><path d="M15 6l-6 6 6 6" /></Svg></button>
                            <h2 style={s('margin: 0; font-size: 20px; line-height: 1.268; font-weight: 700')}>Pick a Google Doc</h2>
                        </div>
                        {[['Fire & Spice dinner menu', 'Edited 3 Nov'], ['Christmas sharing menu', 'Edited 28 Oct'], ['Canapés and bowl food', 'Edited 2 Sep']].map(([name, edited]) => (
                            <button key={name} type="button" className="opt" onClick={done} style={s(OPT)}>
                                <DocIcon /><span style={s(two)}><b style={s('font-size: 16px')}>{name}</b><span style={s(meta)}>{edited}</span></span>
                            </button>
                        ))}
                    </>
                )}
            </div>
        </div>
    );
}

// "Help me create one": an optional brief, then we build a menu from the chef's profile
function Create({ st, set, go }) {
    const toggle = (list, x) => (list.includes(x) ? list.filter((q) => q !== x) : [...list, x]);
    const Chips = ({ options, isOn, pick }) => (
        <div style={s(CHIPS)}>
            {options.map(([key, label]) => <button key={key} type="button" onClick={() => pick(key)} style={s(isOn(key) ? PICK_ON : CHIP_OFF)}>{(isOn(key) ? '✓ ' : '') + label}</button>)}
        </div>
    );
    const create = () => {
        const style = st.brStyle;
        const cuis = parseBrief(st.brCuis.join(', '), {}).cuis;
        const keys = st.brCourses.length ? st.brCourses : ['s', 'm', 'd'];
        const courses = ['c', 's', 'm', 'd'].filter((k) => keys.includes(k)).map((k) => {
            const p = pool(cuis, k);
            const rows = p.filter((r) => r[4] === 'sig').concat(p.filter((r) => r[4] !== 'sig')).slice(0, { c: 3, s: 3, m: 4, d: 2 }[k]);
            const dishes = rows.map((r) => ({ n: r[0], d: r[1], tags: r[2].slice(), sig: r[4] === 'sig', ai: r[4] !== 'sig', tq: r[4] !== 'sig' }));
            return { name: { c: 'Canapés', s: 'Starters', m: 'Mains', d: 'Desserts' }[k], rule: k === 'c' || style === 'Sharing style' || dishes.length < 2 ? 'Served to all' : 'Guests choose 1', dishes };
        });
        const offProfile = cuis.some((c) => !PROFILE_CUIS.includes(c));
        const sources = offProfile
            ? [{ t: 'Your brief: ' + cuis.map((k) => CUIS[k].label).join(', ') }, { t: 'Your profile: 10 years in London kitchens' }]
            : [{ t: 'Your signature dish: slow-roasted lamb shoulder' }, { t: 'Your cuisines: West African, modern European' }, { t: 'Your bio: 3 years running a Dalston supper club' }];
        if (style) sources.unshift({ t: 'Your brief: ' + style.toLowerCase() });
        const title = cuis.length === 1 && offProfile ? CUIS[cuis[0]].label + ' menu' : 'Fire & Spice Dinner';
        go('read', { src: 'create', readMode: 'ai', ed: seed(courses, title, cuis, { sources, fromAi: true }) });
    };
    return (
        <>
            <div style={s(PAGE)}>
                <div style={s('display: flex; align-items: baseline; gap: 10px')}>
                    <h1 style={s(H1)}>Any ideas?</h1>
                    <span style={s('font-size: 13.9px; color: #646C7A')}>Optional</span>
                </div>
                <div style={s('display: flex; flex-direction: column; gap: 10px')}>
                    <span style={s(FIELD)}>Cuisine</span>
                    <Chips options={['West African', 'Modern European', 'Thai', 'Italian', 'Indian', 'Japanese', 'Middle Eastern'].map((c) => [c, c])} isOn={(c) => st.brCuis.includes(c)} pick={(c) => set({ brCuis: toggle(st.brCuis, c) })} />
                </div>
                <div style={s('display: flex; flex-direction: column; gap: 8px')}>
                    <span style={s(FIELD)}>Style</span>
                    <Chips options={['Sharing style', 'Fine dining'].map((c) => [c, c])} isOn={(c) => st.brStyle === c} pick={(c) => set({ brStyle: st.brStyle === c ? null : c })} />
                </div>
                <div style={s('display: flex; flex-direction: column; gap: 8px')}>
                    <span style={s(FIELD)}>Courses</span>
                    <Chips options={[['c', 'Canapés'], ['s', 'Starter'], ['m', 'Main'], ['d', 'Dessert']]} isOn={(k) => st.brCourses.includes(k)} pick={(k) => set({ brCourses: toggle(st.brCourses, k) })} />
                </div>
            </div>
            <Foot back={() => go('start')}><Cta onClick={create}>Continue</Cta></Foot>
        </>
    );
}

function Talk({ st, set, go, say }) {
    const { text, rec, ms, view } = st.talk;
    const setTalk = (p) => set((all) => ({ talk: { ...all.talk, ...(typeof p === 'function' ? p(all.talk) : p) } }));
    const sr = useRef(null);
    const box = useRef(null);
    // Tidy what was said or typed: one line per course, labelled
    const tidyNow = () => setTalk((k) => { const v = tidy(k.text); return { text: v, view: v ? 'formatted' : 'edit' }; });
    const drop = () => { const r = sr.current; sr.current = null; if (r) { r.onresult = null; r.onend = null; r.abort(); } };

    useEffect(() => {
        if (rec !== 'on') return;
        const t = setInterval(() => setTalk((k) => ({ ms: k.ms + 250 })), 250);
        return () => clearInterval(t);
    }, [rec]);
    useEffect(() => { if (rec === 'on' && box.current) box.current.scrollTop = box.current.scrollHeight; }, [text, rec]);
    useEffect(() => drop, []);

    // Real speech-to-text using the browser. Words land in the box as they're heard.
    const recTap = () => {
        if (rec === 'on') { setTalk({ rec: 'paused' }); return sr.current ? sr.current.stop() : tidyNow(); }
        if (sr.current) return;
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) return say("Voice doesn't work in this browser. Type your menu instead.");
        const r = new SR();
        r.lang = 'en-GB';
        r.continuous = true;
        r.interimResults = true;
        r.onresult = (e) => { const heard = [...e.results].map((x) => x[0].transcript.trim()).join(' '); setTalk({ text: (text ? text + ' ' : '') + heard }); };
        r.onerror = (e) => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') say('Allow microphone access to talk, or type your menu instead.'); };
        r.onend = () => { sr.current = null; setTalk((k) => ({ rec: k.ms ? 'paused' : 'idle' })); tidyNow(); };
        sr.current = r;
        r.start();
        setTalk({ rec: 'on', view: 'edit' });
    };
    const type = (e) => { if (rec === 'on') drop(); setTalk({ text: e.target.value, rec: rec === 'on' ? 'paused' : rec }); };
    const edit = () => { setTalk({ view: 'edit' }); setTimeout(() => box.current && box.current.focus(), 30); };
    const next = () => {
        const clean = tidy(text);
        const brief = parseBrief(clean, {});
        go('read', { src: 'talk', readMode: 'talk', talk: { ...st.talk, text: clean, rec: rec === 'on' ? 'paused' : rec }, ed: seed(brief.menu, brief.cuis.length === 1 ? CUIS[brief.cuis[0]].label + ' menu' : 'My menu', brief.cuis, { menuDiet: brief.diet }) });
    };

    const boxStyle = "flex: 0.9 1 0; min-height: 0; border: 1px solid #CED3DB; border-radius: 8px; padding: 14px; font-size: 16px; line-height: 1.55; color: #101828; box-sizing: border-box; overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; width: 100%; resize: none; outline: none; font-family: 'DM Sans', sans-serif; ";
    const formatted = view === 'formatted' && rec !== 'on' && !!text.trim();
    const secs = Math.floor(ms / 1000);
    return (
        <>
            <div style={s('flex-grow: 1; min-height: 0; padding: 28px 20px 16px; display: flex; flex-direction: column; gap: 16px')}>
                <div style={s('display: flex; flex-direction: column; gap: 6px')}>
                    <h1 style={s(H1)}>Tell us about your menu</h1>
                    <p style={s(SUB)}>Rough ideas are fine, we'll tidy it up.</p>
                </div>
                {formatted ? (
                    <button type="button" aria-label="Your menu. Tap to edit" onClick={edit} style={s(boxStyle + 'display: flex; flex-direction: column; gap: 6px; text-align: left; background: #FFFFFF; cursor: text')}>
                        {text.split('\n').filter((l) => l.trim()).map((l, i) => {
                            const m = l.match(/^(Canapés|Starters|Main|Dessert):\s*(.*)$/);
                            return <span key={i} style={s('display: block; white-space: pre-wrap')}><b style={s('font-weight: 700; color: #1D1D35')}>{m ? m[1] + ': ' : ''}</b>{m ? m[2] : l}</span>;
                        })}
                    </button>
                ) : (
                    <textarea ref={box} aria-label="Your menu" placeholder="Tap the mic and talk, or just type" value={text} onChange={type} onBlur={() => rec !== 'on' && tidyNow()} style={s(boxStyle + 'display: block; white-space: pre-wrap')} />
                )}
                {/* The design keeps an empty row here (for prompt chips it never shows). It sets the spacing. */}
                <div />
                <div style={s('flex: none; display: flex; flex-direction: column; align-items: center; gap: 8px')}>
                    <button type="button" aria-label={rec === 'on' ? 'Stop talking' : rec === 'paused' ? 'Keep talking' : 'Start talking'} onClick={recTap} style={s('cursor: pointer; width: 64px; height: 64px; border-radius: 100px; border: 5px solid #FDE3DC; background: #F95738; display: flex; align-items: center; justify-content: center; padding: 0')}>
                        {rec === 'on' ? <span style={s('width: 20px; height: 20px; border-radius: 5px; background: #FFFFFF')} /> : <Mic size={26} stroke="#FFFFFF" strokeWidth="2.2" />}
                    </button>
                    {rec !== 'idle' && (
                        <span role="status" style={s('font-size: 14px; color: #40495C; text-align: center')}>
                            <b style={{ color: '#1D1D35' }}>{Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0')}</b>{' · ' + (rec === 'on' ? 'Listening. Tap to stop.' : 'Paused. Tap to keep talking.')}
                        </span>
                    )}
                    {rec === 'on' && (
                        <div className="wave" aria-hidden="true" style={s('display: flex; align-items: center; justify-content: center; gap: 3px; height: 32px')}>
                            {[8, 14, 22, 12, 26, 18, 10, 20, 30, 16, 12, 24, 14, 8, 18, 26, 12, 6].map((h, i) => <span key={i} style={{ width: 4, height: h, borderRadius: 4, background: '#F95738' }} />)}
                        </div>
                    )}
                </div>
            </div>
            <Foot back={() => go('start')}><Cta onClick={next}>Continue</Cta></Foot>
        </>
    );
}

const MAX_SNAPS = 4;
function Snap({ st, set, go, say }) {
    const n = st.snaps;
    const snap = () => (n >= MAX_SNAPS ? say("That's the most pages for one menu") : set({ snaps: n + 1 }));
    const line = 'font-size: 11px';
    const head = 'text-align: center; font-size: 10px; color: #646C7A';
    // Not in the design: on shorter phones, shrink the viewfinder so the shutter button stays on screen
    const cam = useRef(null);
    const [scale, setScale] = useState(1);
    useEffect(() => setScale(Math.min(1, cam.current.clientHeight / 470)), []);
    return (
        <>
            <div style={s('flex-grow: 1; min-height: 0; overflow: hidden; padding: 24px 20px 20px; display: flex; flex-direction: column; gap: 18px')}>
                <div ref={cam} style={s('margin: -24px -20px 0; height: 470px; min-height: 0; overflow: hidden; background: #1D1D35; display: flex; align-items: center; justify-content: center')}>
                    <div style={{ ...s('width: 390px; height: 470px; flex: none; position: relative; display: flex; align-items: center; justify-content: center'), transform: `scale(${scale})` }}>
                        <div style={s('width: 250px; height: 340px; background: #FBF8F3; transform: rotate(-3deg); border-radius: 4px; padding: 26px 22px; box-sizing: border-box; display: flex; flex-direction: column; gap: 10px; font-family: Georgia, serif; color: #1D1D35; box-shadow: 0 10px 30px rgba(0,0,0,.4)')}>
                            <b style={s('text-align: center; font-size: 17px; letter-spacing: .08em')}>FIRE &amp; SPICE</b>
                            <span style={s(head)}>STARTERS</span><span style={s(line)}>Suya beef skewers, peanut, scotch bonnet</span><span style={s(line)}>Charred hispi, yassa onions</span>
                            <span style={s(head)}>MAIN</span><span style={s(line)}>Slow-roasted lamb shoulder, salsa verde, jollof</span>
                            <span style={s(head)}>DESSERT</span><span style={s(line)}>Puff-puff, salted caramel</span>
                        </div>
                        <div style={s('position: absolute; inset: 50px 48px 60px; border: 3px solid #04A777; border-radius: 12px')} />
                        <span style={s('position: absolute; top: 14px; left: 50%; transform: translateX(-50%); background: #04A777; color: #FFFFFF; border-radius: 100px; padding: 6px 12px; font-size: 13px; font-weight: 700; white-space: nowrap')}>Menu detected · hold still</span>
                    </div>
                </div>
                <div style={s('display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; flex: none')}>
                    <div style={s('display: flex; gap: 6px; justify-self: start; align-items: center')}>
                        <span role="img" aria-label={n + (n > 1 ? ' pages' : ' page') + ' captured'} style={s('width: 44px; height: 56px; border-radius: 6px; background: #F0EAE5; display: flex; align-items: flex-end; justify-content: center; padding-bottom: 4px; box-sizing: border-box; font-size: 10px; white-space: nowrap; font-weight: 700; color: #646C7A')}>{n > 1 ? n + ' pages' : '1 page'}</span>
                        {n < MAX_SNAPS && <button type="button" aria-label="Capture another page" onClick={snap} style={s("cursor: pointer; width: 44px; height: 56px; border-radius: 6px; border: 1.5px dashed #CED3DB; background: #FFFFFF; display: flex; align-items: center; justify-content: center; color: #646C7A; font: 400 20px 'DM Sans', sans-serif; padding: 0")}>+</button>}
                    </div>
                    <button type="button" aria-label="Take photo" onClick={snap} style={s('cursor: pointer; width: 72px; height: 72px; border-radius: 100px; border: 5px solid #F0EAE5; background: #F95738')} />
                    <span />
                </div>
            </div>
            <Foot back={() => go('start')}><Cta onClick={() => go('read', { src: 'snap', readMode: 'scan', ed: scanSeed() })}>Use these photos</Cta></Foot>
        </>
    );
}

const READ = {
    scan: ['Analysing your menu', 'Finding your courses', 'Spotting each dish', 'Checking for allergens'],
    talk: ['Building your menu', 'Reading what you said', 'Filling each course', 'Putting it in order'],
    ai: ['Creating your menu', 'Reading your profile', 'Picking dishes', 'Balancing the courses'],
};
// Skeleton menu that fills in: [delay, heading width] or [delay, dish width, description width]
const ROWS = [[0.2, 28], [0.45, 62, 44], [0.85, 54, 38], [1.5, 22], [1.8, 70, 48], [2.5, 30], [2.8, 48, 34]];
function Reading({ st, go }) {
    useEffect(() => {
        const t = setTimeout(() => go('edit'), 4800);
        return () => clearTimeout(t);
    }, []);
    const [title, a, b, c] = READ[st.readMode];
    return (
        <button type="button" aria-label={title} onClick={() => go('edit')} style={s("flex-grow: 1; min-height: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 36px; padding: 0 28px; border: none; background: none; font-family: 'DM Sans', sans-serif; font-size: 16px; line-height: 1.5; color: #1D1D35; cursor: pointer")}>
            <div aria-hidden="true" style={s('width: 280px; box-sizing: border-box; background: #F8F5F2; border-radius: 16px; padding: 14px; display: flex; flex-direction: column; gap: 8px')}>
                {ROWS.map(([d, w, w2]) => w2 === undefined ? (
                    <span key={d} className="ry-row" style={{ ...s('display: block; height: 8px; border-radius: 4px; background: #CCB6A4; margin: 6px 0 2px 2px'), '--d': d + 's', width: w + '%' }} />
                ) : (
                    <span key={d} className="ry-row" style={{ ...s('display: flex; align-items: center; gap: 10px; background: #FFFFFF; border: 1px solid #E6E9F0; border-radius: 10px; padding: 10px 12px'), '--d': d + 's' }}>
                        <span style={s('flex-grow: 1; display: flex; flex-direction: column; gap: 6px')}>
                            <span style={{ ...s('display: block; height: 8px; border-radius: 4px; background: #1D1D35; opacity: 0.85'), width: w + '%' }} />
                            <span style={{ ...s('display: block; height: 6px; border-radius: 4px; background: #CED3DB'), width: w2 + '%' }} />
                        </span>
                        <span className="ry-tick" style={{ ...s('flex: none; width: 20px; height: 20px; border-radius: 100px; background: #04A777; display: flex; align-items: center; justify-content: center'), '--d': d + 's' }}><Tick size={11} strokeWidth="3.6" /></span>
                    </span>
                ))}
            </div>
            <div style={s('display: flex; flex-direction: column; align-items: center; gap: 10px; width: 100%')}>
                <h1 style={{ ...s(H1), textAlign: 'center' }}>{title}</h1>
                <div className="r-status" role="status" aria-live="polite"><span>{a}</span><span>{b}</span><span>{c}</span></div>
                <div className="ry-bar" aria-hidden="true" style={s('width: 200px; height: 4px; border-radius: 4px; background: #F0EAE5; overflow: hidden; margin-top: 4px')}><i style={s('display: block; height: 100%; width: 0; background: #F95738; border-radius: 4px')} /></div>
            </div>
        </button>
    );
}

const RULES = ['Served to all', 'Guests choose 1', 'Guests choose 2'];
const CODES = DIET.map((q) => q[0]);

function Editor({ st, set, go }) {
    const ed = st.ed;
    const setEd = (p) => set((all) => ({ ed: { ...all.ed, ...p } }));
    const base = normAll(ed.courses);
    const { title, cuis, menuDiet, binned, sources, fromAi, last } = ed;
    const upd = (i, fn) => base.map((c, k) => (k === i ? fn(c) : c));
    const updDish = (i, j, fn) => upd(i, (c) => ({ ...c, dishes: c.dishes.map((d, k) => (k === j ? fn(d) : d)) }));
    // Removed and swapped-out dishes are kept per course type, so Suggest can offer them back
    const bin = (bk, d) => (d.n ? { ...binned, [bk]: [{ ...d, ai: false }, ...(binned[bk] || []).filter((q) => q.n !== d.n)] } : binned);
    const undo = () => {
        if (last.dish) {
            const k = COURSE_OF(base[last.i] ? base[last.i].name : '');
            setEd({ courses: upd(last.i, (c) => ({ ...c, dishes: insert(c.dishes, last.j, last.dish) })), binned: { ...binned, [k]: (binned[k] || []).filter((q) => q.n !== last.dish.n) }, last: null });
        } else setEd({ courses: insert(base, last.i, last.c), last: null });
    };
    const scratch = () => {
        const nb = { ...binned };
        base.forEach((c) => { const k = COURSE_OF(c.name); nb[k] = c.dishes.filter((d) => d.n).map((d) => ({ ...d, ai: false })).concat(nb[k] || []); });
        setEd({ courses: base.map((c) => ({ ...c, dishes: [], rule: 'Served to all' })), binned: nb, title: 'My menu', sources: [], dish: null, sugOpen: null });
    };
    return (
        <>
            <div style={{ ...s(PAGE), position: 'relative' }}>
                {ed.editTitle ? (
                    <div style={s('display: flex; gap: 8px; align-items: center')}>
                        <input aria-label="Menu name" value={title} onChange={(e) => setEd({ title: e.target.value })} style={s("flex-grow: 1; min-width: 0; height: 48px; box-sizing: border-box; border: 1px solid #CED3DB; border-radius: 8px; padding: 0 14px; font: 700 20px 'DM Sans', sans-serif; color: #101828")} />
                        <button type="button" onClick={() => setEd({ editTitle: false })} style={{ ...s(DARK), height: 48, padding: '0 14px' }}>Done</button>
                    </div>
                ) : (
                    <button type="button" onClick={() => setEd({ editTitle: true, courses: base })} aria-label="Rename menu" style={s('display: flex; align-items: center; gap: 10px; border: none; background: none; padding: 0; text-align: left; cursor: pointer')}>
                        <h1 style={{ ...s(H1), color: '#1D1D35' }}>{title}</h1><Pencil size={20} />
                    </button>
                )}
                {!fromAi && (
                    <div style={s('display: flex; flex-direction: column; gap: 8px; margin-top: -8px')}>
                        {ed.mdOpen ? (
                            <div style={s('border: 1px solid #E6E9F0; border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 10px')}>
                                <span style={s(FIELD)}>Dietary for the whole menu</span>
                                <div style={s(CHIPS)}>
                                    {DIET.map(([code, label]) => {
                                        const on = menuDiet.includes(code);
                                        return <button key={code} type="button" onClick={() => setEd({ menuDiet: on ? menuDiet.filter((q) => q !== code) : CODES.filter((q) => q === code || menuDiet.includes(q)), courses: base })} style={s(on ? CHIP_ON : CHIP_OFF)}>{(on ? '✓ ' : '') + label}</button>;
                                    })}
                                </div>
                                <button type="button" onClick={() => setEd({ mdOpen: false, courses: base })} style={{ ...s(DARK), alignSelf: 'flex-end' }}>Done</button>
                            </div>
                        ) : (
                            <div style={s('display: flex; gap: 6px; flex-wrap: wrap; align-items: center')}>
                                {menuDiet.map((code) => <span key={code} style={s('background: #E9F7F0; color: #04A777; border-radius: 100px; padding: 4px 10px; font-size: 13px; font-weight: 700')}>Whole menu: {DIET_LABEL[code]}</span>)}
                                <button type="button" onClick={() => setEd({ mdOpen: true, courses: base })} style={s("height: 28px; border: 1px dashed #CED3DB; background: #FFFFFF; color: #646C7A; border-radius: 100px; padding: 0 10px; font: 700 13px 'DM Sans', sans-serif; cursor: pointer")}>{menuDiet.length ? 'Edit' : '+ This menu caters fully to a specific dietary'}</button>
                            </div>
                        )}
                    </div>
                )}
                {sources.length > 0 && (
                    <div style={s('background: #F8F5F2; border-radius: 12px; padding: 12px 14px; display: flex; flex-direction: column; gap: 8px; font-size: 14px; line-height: 1.4; color: #40495C')}>
                        <span style={s('display: flex; flex-direction: column; gap: 2px')}><b style={s('font-weight: 700; color: #1D1D35')}>Where these ideas come from</b>{sources.map((x) => <span key={x.t}>{x.t}</span>)}</span>
                        <button type="button" onClick={scratch} style={{ ...s(LINK), alignSelf: 'flex-start', lineHeight: 1.4 }}>Start from scratch</button>
                    </div>
                )}
                {base.map((c, i) => {
                    const bk = COURSE_OF(c.name);
                    const sugOpen = ed.sugOpen === i;
                    const page = ed.sugPage[i] || 0;
                    const sugs = sugOpen ? suggestFor(cuis, c.name, c.dishes, menuDiet, page, binned[bk]) : [];
                    return (
                        <div key={i} style={s('border: 1px solid #E6E9F0; border-radius: 14px; padding: 8px 8px 4px 14px')}>
                            <div style={s('display: flex; align-items: center; gap: 6px; min-height: 44px; padding-bottom: 6px')}>
                                {ed.edit === i ? (
                                    <>
                                        <input aria-label="Course name" value={c.name} onChange={(e) => setEd({ courses: upd(i, (x) => ({ ...x, name: e.target.value })) })} style={s("flex-grow: 1; min-width: 0; height: 40px; box-sizing: border-box; border: 1px solid #CED3DB; border-radius: 8px; padding: 0 12px; font: 700 16px 'DM Sans', sans-serif; color: #101828")} />
                                        <button type="button" onClick={() => setEd({ edit: null })} style={{ ...s(DARK), padding: '0 12px' }}>Done</button>
                                    </>
                                ) : (
                                    <>
                                        <button type="button" onClick={() => setEd({ edit: i, courses: base })} aria-label="Rename course" style={s('flex-grow: 1; min-width: 0; display: flex; align-items: center; gap: 8px; border: none; background: none; padding: 0; text-align: left; cursor: pointer')}>
                                            <b style={s("font: 700 17px 'DM Sans', sans-serif; color: #1D1D35")}>{c.name}</b><Pencil />
                                        </button>
                                        <button type="button" onClick={() => setEd({ ruleOpen: ed.ruleOpen === i ? null : i, courses: base })} aria-label="How this course is served" style={s("height: 28px; display: inline-flex; align-items: center; gap: 4px; border: none; font: 700 13px 'DM Sans', sans-serif; line-height: 1; color: #5A35C0; background: #F2EFFB; border-radius: 100px; padding: 0 10px 0 12px; white-space: nowrap; cursor: pointer")}>
                                            {c.rule}<Svg size={14} stroke="#5A35C0" strokeWidth="2.4" style={{ flex: 'none', display: 'block' }}><path d="M6 9l6 6 6-6" /></Svg>
                                        </button>
                                        <button type="button" onClick={() => setEd({ courses: without(base, i), edit: null, dish: null, ruleOpen: null, sugOpen: null, last: { c, i } })} aria-label="Remove course" style={s(ICON_BTN)}>
                                            <Svg size={18} stroke="#646C7A"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" /></Svg>
                                        </button>
                                    </>
                                )}
                            </div>
                            {ed.ruleOpen === i && (
                                <div style={s('display: flex; flex-direction: column; gap: 8px; padding: 0 6px 12px 0')}>
                                    <span style={s('font-size: 13.9px; color: #646C7A')}>How is this course served?</span>
                                    <div style={s(CHIPS)}>
                                        {RULES.map((r) => <button key={r} type="button" onClick={() => setEd({ courses: upd(i, (x) => ({ ...x, rule: r })), ruleOpen: null })} style={s(r === c.rule ? PICK_ON : CHIP_OFF)}>{r}</button>)}
                                    </div>
                                </div>
                            )}
                            {c.dishes.map((d, j) => {
                                const open = () => setEd({ dish: i + '-' + j, courses: base });
                                // The whole-menu dietary is shown once at the top, so a dish only shows tags beyond it
                                const extra = d.tags.filter((code) => !menuDiet.includes(code));
                                const swap = () => {
                                    const names = base.flatMap((q) => q.dishes.map((x) => x.n));
                                    const alt = pool(cuis, bk).concat(pool(Object.keys(CUIS), bk)).find((r) => !names.includes(r[0]) && fits(r, menuDiet));
                                    if (alt) setEd({ courses: updDish(i, j, () => ({ ...toDish(alt, true), g: [], tq: true })), binned: bin(bk, d), dish: null });
                                };
                                return ed.dish === i + '-' + j ? (
                                    <div key={j} style={s('display: flex; flex-direction: column; gap: 14px; padding: 14px 6px 14px 0; border-top: 1px solid #F0EAE5')}>
                                        <label style={s(LABEL)}>Dish name<input value={d.n} onChange={(e) => setEd({ courses: updDish(i, j, (x) => ({ ...x, n: e.target.value, ai: false })) })} placeholder="e.g. Suya beef skewers" style={s(INPUT)} /></label>
                                        <label style={s(LABEL)}>Description<input value={d.d} onChange={(e) => setEd({ courses: updDish(i, j, (x) => ({ ...x, d: e.target.value, ai: false })) })} placeholder="e.g. Peanut, scotch bonnet" style={s(INPUT)} /></label>
                                        <div style={s('display: flex; flex-direction: column; gap: 8px')}>
                                            <span style={s(FIELD)}>Dietary <span style={s('font-size: 13.9px; font-weight: 400; color: #646C7A')}>Tap all that apply</span></span>
                                            <div style={s(CHIPS)}>
                                                {DIET.map(([code, label]) => {
                                                    if (menuDiet.includes(code)) return <button key={code} type="button" disabled style={s(CHIP_ON + '; opacity: 0.6; cursor: default')}>{'✓ ' + label + ' · whole menu'}</button>;
                                                    const on = d.tags.includes(code);
                                                    const sug = !on && d.g.includes(code);
                                                    // Confirming one tag clears the other guesses on this dish
                                                    const toggle = () => setEd({ courses: updDish(i, j, (x) => ({ ...x, g: on ? x.g.filter((q) => q !== code) : [], tags: on ? x.tags.filter((q) => q !== code) : CODES.filter((q) => q === code || x.tags.includes(q)) })) });
                                                    return <button key={code} type="button" onClick={toggle} style={s(on ? CHIP_ON : sug ? SUG_CHIP : CHIP_OFF)}>{(on ? '✓ ' : '') + label + (sug ? ' · suggested' : '')}</button>;
                                                })}
                                            </div>
                                        </div>
                                        <div style={s('display: flex; justify-content: space-between; align-items: center')}>
                                            <button type="button" onClick={() => setEd({ courses: upd(i, (x) => ({ ...x, dishes: without(x.dishes, j) })), dish: null, binned: bin(bk, d), last: { dish: d, i, j } })} style={s(LINK)}>Remove dish</button>
                                            <button type="button" onClick={() => setEd({ dish: null })} style={s(DARK)}>Done</button>
                                        </div>
                                    </div>
                                ) : (
                                    <div key={j} style={s('display: flex; align-items: flex-start; gap: 4px; border-top: 1px solid #F0EAE5')}>
                                        <button type="button" onClick={open} aria-label="Edit dish" style={s("flex-grow: 1; min-width: 0; display: flex; gap: 10px; align-items: flex-start; padding: 12px 0; border: none; background: none; text-align: left; font-family: 'DM Sans', sans-serif; color: #1D1D35; cursor: pointer")}>
                                            <Svg size={16} fill="#CED3DB" stroke="none" style={{ flex: 'none', marginTop: 2 }}><circle cx="9" cy="6" r="1.6" /><circle cx="15" cy="6" r="1.6" /><circle cx="9" cy="12" r="1.6" /><circle cx="15" cy="12" r="1.6" /><circle cx="9" cy="18" r="1.6" /><circle cx="15" cy="18" r="1.6" /></Svg>
                                            <span style={s('flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px')}>
                                                <b style={s('font-size: 15px')}>{d.n || 'New dish'}</b>
                                                {d.d && <span style={s('font-size: 13.9px; color: #646C7A')}>{d.d}</span>}
                                                <span style={s('display: flex; gap: 4px; flex-wrap: wrap; margin-top: 2px')}>
                                                    {extra.map((t) => <span key={t} style={s(PILL)}>{t}</span>)}
                                                    {d.g.filter((q) => !menuDiet.includes(q)).map((t) => <span key={t} title="Suggested, not confirmed" style={s('border: 1px dashed #5A35C0; color: #5A35C0; border-radius: 100px; padding: 1px 8px; font-size: 12px; font-weight: 700')}>{t}</span>)}
                                                    {d.ai && !fromAi && <span style={s('background: #F2EFFB; color: #5A35C0; border-radius: 100px; padding: 2px 8px; font-size: 12px; font-weight: 700')}>Suggested</span>}
                                                    {!extra.length && !d.g.length && !menuDiet.length && <span style={s('border: 1px dashed #CED3DB; color: #646C7A; border-radius: 100px; padding: 1px 8px; font-size: 12px; font-weight: 700')}>+ Dietary</span>}
                                                </span>
                                            </span>
                                        </button>
                                        <span style={s('flex: none; display: flex; align-items: center; gap: 2px; padding-top: 8px')}>
                                            {!ed.noSwap && (
                                                <button type="button" onClick={swap} aria-label="Swap for another idea" title="Swap for another idea" style={s(ICON_BTN)}>
                                                    <Svg size={18} stroke="#646C7A" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3l4 4-4 4" /><path d="M3 11V9a2 2 0 012-2h16" /><path d="M7 21l-4-4 4-4" /><path d="M21 13v2a2 2 0 01-2 2H3" /></Svg>
                                                </button>
                                            )}
                                            <button type="button" onClick={open} aria-label="Edit dish" style={s(ICON_BTN)}><Pencil /></button>
                                        </span>
                                    </div>
                                );
                            })}
                            {!c.dishes.length && (
                                <div style={s('border: 1.5px dashed #CED3DB; border-radius: 12px; padding: 12px 14px; margin: 4px 6px 8px 0; background: #F8F5F2; display: flex; flex-direction: column; gap: 2px')}>
                                    <b style={s('font-size: 15px')}>No {(c.name || 'course').toLowerCase()}</b>
                                    <span style={s('font-size: 13.9px; color: #646C7A')}>This course won't show on your menu. Add a dish to include it.</span>
                                </div>
                            )}
                            {sugOpen && (
                                <div style={s('border-top: 1px solid #F0EAE5; padding: 12px 6px 4px 0; display: flex; flex-direction: column; gap: 8px')}>
                                    <span style={s('display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 700; color: #5A35C0; letter-spacing: 0.04em')}><Spark size={12} />SUGGESTIONS</span>
                                    {sugs.map((sg) => (
                                        <div key={sg.dish.n} style={s('border: 1px solid #E6E9F0; border-radius: 12px; padding: 10px 12px; display: flex; align-items: center; gap: 10px; background: #FFFFFF')}>
                                            <span style={s('flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px')}>
                                                {sg.removed && <span style={s('font-size: 12px; font-weight: 700; color: #646C7A')}>You removed this</span>}
                                                <b style={s('font-size: 15px')}>{sg.dish.n}</b>
                                                <span style={s('font-size: 13.9px; color: #646C7A')}>{sg.dish.d}</span>
                                            </span>
                                            <button type="button" style={s(SMALL)} onClick={() => setEd({
                                                courses: upd(i, (x) => { const dishes = [...x.dishes, { ...sg.dish, ai: !sg.removed && sg.dish.ai }]; return { ...x, dishes, rule: dishes.length > 1 && x.rule === 'Served to all' ? 'Guests choose 1' : x.rule }; }),
                                                binned: { ...binned, [bk]: (binned[bk] || []).filter((x) => x.n !== sg.dish.n) },
                                            })}>{sg.removed ? 'Bring back' : 'Add'}</button>
                                        </div>
                                    ))}
                                    {!sugs.length && <span style={s('font-size: 13.9px; color: #646C7A')}>No more ideas that fit this menu's dietary rules.</span>}
                                    <div style={s('display: flex; justify-content: space-between; align-items: center')}>
                                        <button type="button" onClick={() => setEd({ sugPage: { ...ed.sugPage, [i]: page + 1 } })} style={s("border: none; background: none; padding: 6px 0; font: 700 14px 'DM Sans', sans-serif; color: #5A35C0; cursor: pointer")}>More ideas</button>
                                        <button type="button" onClick={() => setEd({ sugOpen: null })} style={{ ...s(LINK), padding: '6px 0' }}>Hide</button>
                                    </div>
                                </div>
                            )}
                            <div style={s('display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #F0EAE5')}>
                                <button type="button" onClick={() => setEd({ courses: upd(i, (x) => ({ ...x, dishes: [...x.dishes, { n: '', d: '', tags: [] }] })), dish: i + '-' + c.dishes.length })} style={s("text-align: left; padding: 10px 0; border: none; background: none; font: 700 14px 'DM Sans', sans-serif; color: #F95738; cursor: pointer")}>+ Add a dish</button>
                                {!sugOpen && <button type="button" onClick={() => setEd({ sugOpen: i, courses: base })} style={s("display: inline-flex; align-items: center; gap: 4px; padding: 10px 6px 10px 0; border: none; background: none; font: 700 14px 'DM Sans', sans-serif; color: #5A35C0; cursor: pointer")}><Spark size={14} />Suggest</button>}
                            </div>
                        </div>
                    );
                })}
                <button type="button" onClick={() => setEd({ courses: [...base, { name: 'New course', rule: 'Served to all', dishes: [] }], edit: base.length })} style={s("align-self: flex-start; border: none; background: none; padding: 4px 0; font: 700 15px 'DM Sans', sans-serif; color: #1D1D35; cursor: pointer")}>+ Add a course</button>
                {last && (
                    <div role="status" style={s('position: sticky; bottom: 0; background: #1D1D35; color: #FFFFFF; border-radius: 12px; padding: 12px 14px; display: flex; justify-content: space-between; align-items: center; font-size: 14px')}>
                        <span>{(last.dish ? last.dish.n || 'Dish' : last.c.name) + ' removed'}</span>
                        <button type="button" onClick={undo} style={{ ...s(LINK), color: '#FFFFFF', padding: '1px 6px' }}>Undo</button>
                    </div>
                )}
            </div>
            <Foot back={() => go(st.src)}><Cta onClick={() => go('saved')}>See preview</Cta></Foot>
        </>
    );
}

// How customers will see the menu. Guessed tags the chef never tapped are left out.
function Saved({ st, go }) {
    const { title, menuDiet } = st.ed;
    const courses = normAll(st.ed.courses)
        .map((c) => ({ ...c, dishes: c.dishes.filter((d) => d.n && d.n !== 'New dish').map((d) => ({ ...d, tags: d.tags.filter((t) => !menuDiet.includes(t)) })) }))
        .filter((c) => c.dishes.length);
    return (
        <>
            <div style={s(PAGE)}>
                <div style={s('display: flex; flex-direction: column; gap: 6px')}>
                    <h1 style={s(H1)}>Check it reads right</h1>
                    <p style={s(SUB)}>This is how customers will see it.</p>
                </div>
                <div style={s('border: 1px solid #E6E9F0; border-radius: 16px; padding: 20px; display: flex; flex-direction: column; gap: 16px; background: #FFFFFF; box-shadow: 0 1px 2px rgba(16,24,40,0.05)')}>
                    <div style={s('display: flex; flex-direction: column; gap: 4px')}>
                        <h2 style={s('margin: 0; font-size: 22px; line-height: 1.268; font-weight: 700')}>{title}</h2>
                        {menuDiet.length > 0 && <span style={{ ...s(PILL), alignSelf: 'flex-start', marginTop: 4 }}>Whole menu: {menuDiet.map((q) => DIET_LABEL[q]).join(', ')}</span>}
                    </div>
                    {courses.map((c, i) => (
                        <div key={i} style={s('display: flex; flex-direction: column; gap: 12px; border-top: 1px solid #F0EAE5; padding-top: 16px')}>
                            <div style={s('display: flex; justify-content: space-between; align-items: baseline; gap: 8px')}><b style={s('font-size: 17px')}>{c.name}</b><span style={s('font-size: 13.9px; color: #646C7A')}>{c.rule === 'Served to all' ? '' : c.rule.replace('Guests choose', 'Choose')}</span></div>
                            {c.dishes.map((d, j) => (
                                <div key={j} style={s('display: flex; flex-direction: column; gap: 3px')}>
                                    <b style={s('font-size: 15px')}>{d.n}</b>
                                    {d.d && <span style={s('font-size: 13.9px; line-height: 1.4; color: #646C7A')}>{d.d}</span>}
                                    {d.tags.length > 0 && <span style={s('display: flex; gap: 4px; flex-wrap: wrap; margin-top: 2px')}>{d.tags.map((t) => <span key={t} style={s(PILL)}>{t}</span>)}</span>}
                                </div>
                            ))}
                        </div>
                    ))}
                    {!courses.length && <span style={s('font-size: 14px; color: #646C7A')}>No dishes yet. Go back and add some.</span>}
                </div>
            </div>
            <Foot back={() => go('edit')} backLabel="Make edits"><Cta onClick={() => go('added')}>Add menu</Cta></Foot>
        </>
    );
}

function Added({ st, set }) {
    return (
        <>
            <div style={s('flex-grow: 1; min-height: 0; overflow-y: auto; padding: 28px 20px 20px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; text-align: center')}>
                <div style={s('position: relative; width: 88px; height: 88px; display: flex; align-items: center; justify-content: center')}>
                    <span className="ma-ring" style={s('position: absolute; inset: 0; border-radius: 100px; background: #E9F7F0')} />
                    <span className="ma-pulse" style={s('position: absolute; inset: 8px; border-radius: 100px; border: 2px solid #04A777')} />
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((r, i) => <span key={r} className="ma-ray" style={{ '--r': r + 'deg', background: i % 2 ? '#04A777' : '#F95738' }} />)}
                    <span className="ma-badge" style={s('position: relative; width: 72px; height: 72px; border-radius: 100px; background: #04A777; display: flex; align-items: center; justify-content: center')}><Tick size={36} strokeWidth="3" /></span>
                </div>
                <div className="ma-up" style={s('display: flex; flex-direction: column; gap: 6px; align-items: center')}>
                    <h1 style={s(H1)}>Menu added</h1>
                    <p style={s(SUB)}><b style={{ color: '#1D1D35' }}>{st.ed.title}</b> is on your profile.</p>
                </div>
            </div>
            <Foot><Cta onClick={() => set(fresh())}>Add another</Cta></Foot>
        </>
    );
}

const SCREENS = { start: Start, create: Create, talk: Talk, snap: Snap, read: Reading, edit: Editor, saved: Saved, added: Added };

export default function App() {
    const [st, setSt] = useState(fresh);
    const set = (p) => setSt((all) => ({ ...all, ...(typeof p === 'function' ? p(all) : p) }));
    const timer = useRef(null);
    const say = (m) => {
        clearTimeout(timer.current);
        set({ toast: m });
        timer.current = setTimeout(() => set({ toast: null }), 2600);
    };
    // Changing screen clears any toast, closes the upload sheet and pauses recording
    const go = (to, extra) => {
        clearTimeout(timer.current);
        set((all) => ({ screen: to, toast: null, upOpen: false, talk: all.talk.rec === 'on' ? { ...all.talk, rec: 'paused' } : all.talk, ...extra }));
    };
    const Screen = SCREENS[st.screen];
    const tab = 'flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; border: none; background: none; padding: 0; color: #646C7A; font-size: 12.8px; line-height: 1.5; cursor: pointer';
    return (
        <div className="stage">
            <div className="phone mb" style={s("width: 100%; max-width: 390px; max-height: 844px; position: relative; box-sizing: border-box; background: #FFFFFF; font-family: 'DM Sans', sans-serif; color: #1D1D35; display: flex; flex-direction: column; overflow: hidden")}>
                <div style={s('height: 56px; flex: none; padding: 0 16px 0 20px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #E6E9F0; background: #FFFFFF')}>
                    <Logo aria-label="yhangry" style={{ height: 26, display: 'block' }} />
                    <button type="button" aria-label="Menu" onClick={() => say('Menu is outside this prototype')} style={s('cursor: pointer; width: 44px; height: 44px; border: none; background: none; display: flex; align-items: center; justify-content: flex-end; padding: 0')}><Svg size={26}><path d="M3 6h18M3 12h18M3 18h18" /></Svg></button>
                </div>
                <Screen key={st.screen} st={st} set={set} go={go} say={say} />
                <nav aria-label="Main" style={s('height: 64px; flex: none; padding-bottom: 12px; border-top: 1px solid #E6E9F0; background: #FFFFFF; display: flex')}>
                    <button type="button" onClick={() => say("No bookings yet. They'll show here once you're live.")} style={s(tab)}><Svg stroke="#646C7A" strokeWidth="1.6"><path d="M7 3v8M5 3v4a2 2 0 004 0V3M7 11v10M16 3c-2 2-2 6 0 8v10" /></Svg>Bookings</button>
                    <button type="button" onClick={() => say('Requests are outside this prototype')} style={s(tab)}><Svg stroke="#646C7A" strokeWidth="1.6"><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h4" /></Svg>Requests</button>
                    <button type="button" onClick={() => go('edit')} style={s(tab)}><Svg stroke="#646C7A" strokeWidth="1.6"><path d="M4 11h16v6a3 3 0 01-3 3H7a3 3 0 01-3-3z" /><path d="M2 11h20M9 4v3M12 4v3M15 4v3" /></Svg>Menus</button>
                </nav>
                {st.upOpen && <UploadSheet st={st} set={set} go={go} />}
                {st.toast && <div style={s("position: absolute; left: 16px; right: 16px; bottom: 92px; z-index: 50; background: #1D1D35; color: #FFFFFF; border-radius: 12px; padding: 12px 16px; font: 500 14px/1.45 'DM Sans', sans-serif; box-shadow: 0 8px 24px rgba(16,24,40,0.18)")}>{st.toast}</div>}
            </div>
        </div>
    );
}
