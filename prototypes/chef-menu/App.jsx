import { useEffect, useRef, useState } from 'react';
import Logo from '@shared/Logo';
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
const FOOT = 'flex: none; padding: 16px 20px 14px; border-top: 1px solid #E6E9F0; display: flex; align-items: center; justify-content: flex-end; gap: 12px; background: #FFFFFF';
const CTA = "height: 48px; padding: 0 20px; border: none; border-radius: 8px; background: #F95738; display: flex; align-items: center; font: 700 16px 'DM Sans', sans-serif; color: #FFFFFF; cursor: pointer";
const LABEL = 'display: flex; flex-direction: column; gap: 6px; font-size: 16px; font-weight: 500; color: #40495C';
const HINT = 'font-size: 13.9px; font-weight: 400; color: #646C7A';
const INPUT = "height: 48px; box-sizing: border-box; border: 1px solid #CED3DB; border-radius: 8px; padding: 0 14px; font: 400 16px 'DM Sans', sans-serif; color: #101828; outline: none; width: 100%";
const DARK = "height: 40px; padding: 0 16px; border: none; border-radius: 8px; background: #1D1D35; color: #FFFFFF; font: 700 14px 'DM Sans', sans-serif; cursor: pointer";
const LINK = "border: none; background: none; padding: 0; font: 700 14px 'DM Sans', sans-serif; color: #646C7A; text-decoration: underline; cursor: pointer";
const CHIP_OFF = "height: 36px; padding: 0 12px; border-radius: 100px; border: 1px solid #CED3DB; background: #FFFFFF; color: #1D1D35; font: 500 14px 'DM Sans', sans-serif; cursor: pointer";
const CHIP_GREEN = "height: 36px; padding: 0 12px; border-radius: 100px; border: 1px solid #04A777; background: #E9F7F0; color: #04A777; font: 700 14px 'DM Sans', sans-serif; cursor: pointer";
const CHIP_VIOLET = "height: 36px; padding: 0 12px; border-radius: 100px; border: 1px solid #5A35C0; background: #F2EFFB; color: #5A35C0; font: 700 14px 'DM Sans', sans-serif; cursor: pointer";

const Svg = ({ size = 24, children, ...p }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#1D1D35" strokeWidth="2" aria-hidden="true" {...p}>
        {children}
    </svg>
);
const Pencil = ({ size = 16 }) => <Svg size={size} stroke="#646C7A" style={{ flex: 'none' }}><path d="M4 20h4L19 9l-4-4L4 16z" /></Svg>;
const Spark = ({ size }) => <Svg size={size} fill="#5A35C0" stroke="none" style={{ flex: 'none' }}><path d="M12 2l2.2 6.1L20.5 10l-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-1.9z" /></Svg>;
const Mic = (p) => <Svg {...p}><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0014 0M12 18v3" /></Svg>;

// The menu every "we read your menu" route lands on
const MENU = {
    title: 'Fire & Spice Dinner',
    courses: [
        { name: 'Starters', rule: 'Guests choose 1', dishes: [
            { n: 'Suya beef skewers', d: 'Peanut, scotch bonnet, pickled red onion', tags: [] },
            { n: 'Charred hispi cabbage', d: 'Yassa onions, toasted cashew', tags: ['V', 'GF'] },
        ] },
        { name: 'Main', rule: 'Served to all', dishes: [{ n: 'Slow-roasted lamb shoulder', d: 'Salsa verde, smoky jollof, charred greens', tags: ['GF'] }] },
        { name: 'Dessert', rule: 'Served to all', dishes: [{ n: 'Puff-puff', d: 'Salted caramel, clementine', tags: ['V'] }] },
    ],
};
const BLANK = { title: 'My menu', courses: ['Starters', 'Main', 'Dessert'].map((name) => ({ name, rule: 'Served to all', dishes: [] })) };

function Start({ go }) {
    const tile = 'border: 1px solid #CED3DB; background: #FFFFFF; border-radius: 16px; padding: 16px; display: flex; flex-direction: column; gap: 10px; min-height: 132px; box-sizing: border-box; text-align: left; color: #1D1D35; cursor: pointer';
    const Tile = ({ to, title, text, violet, children }) => (
        <button type="button" onClick={() => go(to)} style={{ ...s(tile), ...(violet && { borderColor: '#F2EFFB', background: '#F2EFFB' }) }}>
            {children}
            <b style={s('font-size: 16px; line-height: 1.25')}>{title}</b>
            <span style={s('font-size: 13.9px; line-height: 1.4; color: #646C7A')}>{text}</span>
        </button>
    );
    return (
        <div style={s(PAGE)}>
            <h1 style={s(H1)}>Add your first menu</h1>
            <div style={s('display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px')}>
                <Tile to="read" title="Upload" text="PDF, word doc or a photo"><Svg><path d="M12 16V4M7 9l5-5 5 5M5 20h14" /></Svg></Tile>
                <Tile to="snap" title="Take a picture" text="Of a printed menu, or your laptop screen"><Svg><rect x="3" y="6" width="18" height="14" rx="3" /><circle cx="12" cy="13" r="3.5" /><path d="M8 6l1.5-2h5L16 6" /></Svg></Tile>
                <Tile to="talk" title="Type or talk it" text="Tell us the dishes, we'll lay it out"><Mic /></Tile>
                <Tile to="create" title="Help me create one" text="We build one based on what we've learnt about you" violet><Spark /></Tile>
            </div>
        </div>
    );
}

function Create({ go }) {
    const [mc, setMc] = useState([
        { label: 'MAIN · YOUR SIGNATURE', name: 'Main', one: 'main', dishes: [{ n: 'Slow-roasted lamb shoulder', d: 'Suya spice, salsa verde, smoky jollof', k: 'kept' }] },
        { label: 'STARTER', name: 'Starters', one: 'starter', dishes: [
            { n: 'Charred hispi cabbage', d: 'Yassa onions, toasted cashew', k: 'kept', tags: ['V', 'GF'] },
            { n: 'Plantain croquettes', d: 'Scotch bonnet mayo, lime', k: 'suggest', alt: { n: 'Suya beef skewers', d: 'Peanut, scotch bonnet' } },
        ] },
        { label: 'DESSERT', name: 'Dessert', one: 'dessert', dishes: [] },
    ]);
    const [open, setOpen] = useState(null);
    const setDishes = (ci, fn) => setMc(mc.map((c, i) => (i === ci ? { ...c, dishes: fn(c.dishes) } : c)));
    const patch = (ci, di, p) => setDishes(ci, (ds) => ds.map((d, i) => (i === di ? { ...d, ...p } : d)));
    const small = "height: 32px; padding: 0 12px; border-radius: 8px; border: 1px solid #CED3DB; background: #FFFFFF; display: inline-flex; align-items: center; font: 700 13px 'DM Sans', sans-serif; color: #1D1D35; cursor: pointer";
    const toEditor = () => {
        const dishes = (name) => mc.find((c) => c.name === name).dishes.filter((d) => d.n).map((d) => ({ n: d.n, d: d.d, tags: d.tags || [] }));
        go('edit', { title: MENU.title, courses: ['Starters', 'Main', 'Dessert'].map((name) => ({ name, rule: name === 'Starters' && dishes(name).length > 1 ? 'Guests choose 1' : 'Served to all', dishes: dishes(name) })) });
    };
    return (
        <>
            <div style={s(PAGE)}>
                <div style={s('display: flex; flex-direction: column; gap: 6px')}>
                    <h1 style={s(H1)}>Let's build it around you</h1>
                    <p style={s(SUB)}>Keep what feels like you, swap what doesn't.</p>
                </div>
                <div style={s('background: #F2EFFB; border-radius: 12px; padding: 10px 12px; display: flex; gap: 8px; align-items: center; font-size: 14px; color: #5A35C0; font-weight: 500')}>
                    <Spark size={16} /><span>From your profile: suya lamb signature dish · modern European · West African</span>
                </div>
                {mc.map((c, ci) => (
                    <div key={c.name} style={s('display: flex; flex-direction: column; gap: 8px')}>
                        <span style={s('font-size: 13px; font-weight: 700; color: #646C7A; letter-spacing: 0.04em')}>{c.label}</span>
                        {c.dishes.map((d, di) => open === ci + '-' + di ? (
                            <div key={di} style={s('border: 1px solid #CED3DB; border-radius: 12px; padding: 14px; display: flex; flex-direction: column; gap: 12px; background: #FFFFFF')}>
                                <label style={s(LABEL)}>Dish name<input value={d.n} onChange={(e) => patch(ci, di, { n: e.target.value, k: 'kept' })} placeholder="e.g. Puff-puff" style={s(INPUT)} /></label>
                                <label style={s(LABEL)}>Description<input value={d.d} onChange={(e) => patch(ci, di, { d: e.target.value, k: 'kept' })} placeholder="Key ingredients, how it's cooked" style={s(INPUT)} /></label>
                                <div style={s('display: flex; justify-content: space-between; align-items: center')}>
                                    <button type="button" onClick={() => { setDishes(ci, (ds) => without(ds, di)); setOpen(null); }} style={s(LINK)}>Remove dish</button>
                                    <button type="button" onClick={() => setOpen(null)} style={s(DARK)}>Done</button>
                                </div>
                            </div>
                        ) : (
                            <div key={di} style={s('border: 1px solid #E6E9F0; border-radius: 12px; padding: 12px 14px; display: flex; align-items: center; justify-content: space-between; gap: 10px; background: #FFFFFF')}>
                                <button type="button" onClick={() => setOpen(ci + '-' + di)} aria-label="Edit dish" style={s("flex-grow: 1; min-width: 0; display: flex; gap: 8px; align-items: flex-start; border: none; background: none; padding: 0; text-align: left; font-family: 'DM Sans', sans-serif; color: #1D1D35; cursor: pointer")}>
                                    <span style={s('display: flex; flex-direction: column; gap: 2px; min-width: 0')}><b style={s('font-size: 15px')}>{d.n || 'New dish'}</b><span style={s('font-size: 13.9px; color: #646C7A')}>{d.d}</span></span>
                                    <span style={s('flex: none; margin-top: 2px; display: flex')}><Pencil /></span>
                                </button>
                                {d.k === 'suggest' ? (
                                    <span style={s('display: flex; gap: 6px; flex: none')}>
                                        <button type="button" onClick={() => patch(ci, di, { ...d.alt, alt: { n: d.n, d: d.d } })} style={s(small)}>Swap</button>
                                        <button type="button" onClick={() => patch(ci, di, { k: 'kept' })} style={{ ...s(small), border: 'none', background: '#1D1D35', color: '#FFFFFF' }}>Keep</button>
                                    </span>
                                ) : (
                                    <span style={s('display: flex; gap: 4px; align-items: center; color: #04A777; font-size: 13px; font-weight: 700; flex: none')}><Svg size={14} stroke="#04A777" strokeWidth="2.6"><path d="M5 12l5 5 9-10" /></Svg>Kept</span>
                                )}
                            </div>
                        ))}
                        {!c.dishes.length && (
                            <div style={s('border: 1.5px dashed #CED3DB; border-radius: 12px; padding: 12px 14px; display: flex; align-items: center; justify-content: space-between; gap: 10px; background: #F8F5F2')}>
                                <span style={s('display: flex; flex-direction: column; gap: 2px')}><b style={s('font-size: 15px')}>No {c.one}</b><span style={s('font-size: 13.9px; color: #646C7A')}>Not every menu needs one</span></span>
                                <button type="button" onClick={() => { setDishes(ci, () => [{ n: '', d: '', k: 'kept' }]); setOpen(ci + '-0'); }} style={s(small)}>Add a {c.one}</button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
            <div style={{ ...s(FOOT), justifyContent: 'space-between' }}>
                <button type="button" onClick={() => go('edit', BLANK)} style={s(LINK)}>Start from scratch</button>
                <button type="button" onClick={toEditor} style={s(CTA)}>Continue</button>
            </div>
        </>
    );
}

function Talk({ go, say }) {
    const [text, setText] = useState('');
    const [rec, setRec] = useState(false);
    const [secs, setSecs] = useState(0);
    const sr = useRef(null);

    useEffect(() => {
        if (!rec) return;
        const t = setInterval(() => setSecs((x) => x + 1), 1000);
        return () => clearInterval(t);
    }, [rec]);
    useEffect(() => () => sr.current?.abort(), []);

    // Real speech-to-text using the browser. What was said lands in the text box when recording stops.
    const toggle = () => {
        if (rec) return sr.current.stop();
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) return say("Voice doesn't work in this browser. Type your menu instead.");
        let heard = '';
        sr.current = new SR();
        sr.current.lang = 'en-GB';
        sr.current.continuous = true;
        sr.current.onresult = (e) => { heard = [...e.results].map((r) => r[0].transcript.trim()).join(' '); };
        sr.current.onerror = (e) => { if (e.error === 'not-allowed') say('Allow microphone access to talk, or type your menu instead.'); };
        sr.current.onend = () => { setRec(false); if (heard) setText((t) => (t ? t + ' ' : '') + heard); };
        sr.current.start();
        setRec(true);
    };

    return (
        <>
            <div style={s(PAGE)}>
                <div style={s('display: flex; flex-direction: column; gap: 6px')}>
                    <h1 style={s(H1)}>Tell us about your menu</h1>
                    <p style={s(SUB)}>Rough ideas are fine, we'll tidy it up.</p>
                </div>
                <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. Three courses. To start, suya beef skewers or charred hispi cabbage for veggies." style={s("border: 1px solid #CED3DB; border-radius: 8px; padding: 14px; font-size: 16px; line-height: 1.55; color: #101828; height: 120px; flex: none; box-sizing: border-box; width: 100%; resize: none; outline: none; font-family: 'DM Sans', sans-serif; display: block")} />
                <div style={s('display: flex; flex-direction: column; align-items: center; gap: 8px')}>
                    <div className={'wave' + (rec ? ' on' : '')} style={s('display: flex; align-items: center; justify-content: center; gap: 3px; height: 32px')}>
                        {[8, 14, 22, 12, 26, 18, 10, 20, 30, 16, 12, 24, 14, 8, 18, 26, 12, 6].map((h, i) => (
                            <span key={i} style={{ width: 4, height: h, borderRadius: 4, background: rec ? '#F95738' : '#FDE3DC' }} />
                        ))}
                    </div>
                    <button type="button" onClick={toggle} aria-label={rec ? 'Stop recording' : 'Start recording'} style={s('cursor: pointer; width: 64px; height: 64px; border-radius: 100px; border: 5px solid #FDE3DC; background: #F95738; display: flex; align-items: center; justify-content: center')}>
                        {rec ? <span style={s('width: 20px; height: 20px; border-radius: 5px; background: #FFFFFF')} /> : <Mic stroke="#FFFFFF" />}
                    </button>
                    <span style={s('font-size: 14px; color: #40495C; text-align: center')}>
                        <b style={{ color: '#1D1D35' }}>{Math.floor(secs / 60)}:{String(secs % 60).padStart(2, '0')}</b> · {rec ? 'Listening. Tap to stop.' : secs ? 'Paused. Tap to keep talking.' : 'Tap to start talking.'}
                    </span>
                </div>
            </div>
            <div style={s(FOOT)}><button type="button" onClick={() => go('read')} style={s(CTA)}>Build menu</button></div>
        </>
    );
}

function Snap({ go, say }) {
    const line = 'font-size: 11px';
    const head = 'text-align: center; font-size: 10px; color: #646C7A';
    // Shorter phones: shrink the viewfinder so the shutter button stays on screen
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
                    <div style={s('display: flex; gap: 6px; justify-self: start')}>
                        <span style={s('width: 44px; height: 56px; border-radius: 6px; background: #F0EAE5')} />
                        <span style={s('width: 44px; height: 56px; border-radius: 6px; border: 1.5px dashed #CED3DB; display: flex; align-items: center; justify-content: center; color: #646C7A; font-size: 20px')}>+</span>
                    </div>
                    <button type="button" aria-label="Take photo" onClick={() => say('Page captured')} style={s('cursor: pointer; width: 72px; height: 72px; border-radius: 100px; border: 5px solid #F0EAE5; background: #F95738')} />
                    <span />
                </div>
            </div>
            <div style={s(FOOT)}><button type="button" onClick={() => go('read')} style={s(CTA)}>Use these photos</button></div>
        </>
    );
}

function Reading({ go }) {
    useEffect(() => {
        const t = setTimeout(() => go('edit', MENU), 4800);
        return () => clearTimeout(t);
    }, []);
    const lines = [['h', 40, 0.1], ['', 85, 0.3], ['', 70, 0.45], ['h', 34, 0.7], ['', 90, 0.9], ['', 60, 1.05], ['h', 40, 1.3], ['', 80, 1.5], ['', 55, 1.65]];
    return (
        <div aria-label="Analysing your menu" style={s('flex-grow: 1; min-height: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 36px; padding: 0 28px; color: #1D1D35')}>
            <div style={s('position: relative; width: 300px; height: 300px; display: flex; align-items: center; justify-content: center')}>
                <div className="r-halo" />
                <div className="r-card">
                    {lines.map(([c, w, delay], i) => <i key={i} className={c} style={{ '--w': w + '%', animationDelay: delay + 's' }} />)}
                    <div className="r-scan" />
                </div>
            </div>
            <div style={s('display: flex; flex-direction: column; align-items: center; gap: 10px; width: 100%')}>
                <h1 style={{ ...s(H1), textAlign: 'center' }}>Analysing your menu</h1>
                <div className="r-status" role="status" aria-live="polite"><span>Finding your courses</span><span>Spotting each dish</span><span>Checking for allergens</span></div>
            </div>
        </div>
    );
}

const without = (a, i) => a.filter((_, k) => k !== i);
const insert = (a, i, x) => [...a.slice(0, i), x, ...a.slice(i)];
const RULES = ['Served to all', 'Guests choose 1', 'Guests choose 2'];
const DIET = [['V', 'Vegetarian'], ['VG', 'Vegan'], ['GF', 'Gluten-free'], ['DF', 'Dairy-free'], ['NF', 'Nut-free']];

function Editor({ menu, setMenu, go }) {
    const [editTitle, setEditTitle] = useState(false);
    const [edit, setEdit] = useState(null); // course being renamed
    const [ruleOpen, setRuleOpen] = useState(null);
    const [dish, setDish] = useState(null); // open dish, as "course-dish"
    const [last, setLast] = useState(null); // last thing removed, for Undo
    const { title, courses } = menu;
    const setCourses = (next) => setMenu({ title, courses: next });
    const upd = (i, p) => setCourses(courses.map((c, k) => (k === i ? { ...c, ...p } : c)));
    const updDish = (i, j, p) => upd(i, { dishes: courses[i].dishes.map((d, k) => (k === j ? { ...d, ...p } : d)) });
    const undo = () => {
        if (last.dish) upd(last.i, { dishes: insert(courses[last.i].dishes, last.j, last.dish) });
        else setCourses(insert(courses, last.i, last.c));
        setLast(null);
    };
    return (
        <>
            <div style={{ ...s(PAGE), position: 'relative' }}>
                {editTitle ? (
                    <div style={s('display: flex; gap: 8px; align-items: center')}>
                        <input aria-label="Menu name" value={title} onChange={(e) => setMenu({ title: e.target.value, courses })} style={s("flex-grow: 1; min-width: 0; height: 48px; box-sizing: border-box; border: 1px solid #CED3DB; border-radius: 8px; padding: 0 14px; font: 700 20px 'DM Sans', sans-serif; color: #101828")} />
                        <button type="button" onClick={() => setEditTitle(false)} style={{ ...s(DARK), height: 48, padding: '0 14px' }}>Done</button>
                    </div>
                ) : (
                    <button type="button" onClick={() => setEditTitle(true)} aria-label="Rename menu" style={s('display: flex; align-items: center; gap: 10px; border: none; background: none; padding: 0; text-align: left; cursor: pointer')}>
                        <h1 style={{ ...s(H1), color: '#1D1D35' }}>{title}</h1><Pencil size={20} />
                    </button>
                )}
                {courses.map((c, i) => (
                    <div key={i} style={s('border: 1px solid #E6E9F0; border-radius: 14px; padding: 8px 8px 4px 14px')}>
                        <div style={s('display: flex; align-items: center; gap: 6px; min-height: 44px; padding-bottom: 6px')}>
                            {edit === i ? (
                                <>
                                    <input aria-label="Course name" value={c.name} onChange={(e) => upd(i, { name: e.target.value })} style={s("flex-grow: 1; min-width: 0; height: 40px; box-sizing: border-box; border: 1px solid #CED3DB; border-radius: 8px; padding: 0 12px; font: 700 16px 'DM Sans', sans-serif; color: #101828")} />
                                    <button type="button" onClick={() => setEdit(null)} style={{ ...s(DARK), padding: '0 12px' }}>Done</button>
                                </>
                            ) : (
                                <>
                                    <button type="button" onClick={() => setEdit(i)} aria-label="Rename course" style={s('flex-grow: 1; min-width: 0; display: flex; align-items: center; gap: 8px; border: none; background: none; padding: 0; text-align: left; cursor: pointer')}>
                                        <b style={s("font: 700 17px 'DM Sans', sans-serif; color: #1D1D35")}>{c.name}</b><Pencil />
                                    </button>
                                    <button type="button" onClick={() => setRuleOpen(ruleOpen === i ? null : i)} aria-label="How this course is served" style={s("height: 28px; display: inline-flex; align-items: center; gap: 4px; border: none; font: 700 13px 'DM Sans', sans-serif; line-height: 1; color: #5A35C0; background: #F2EFFB; border-radius: 100px; padding: 0 10px 0 12px; white-space: nowrap; cursor: pointer")}>
                                        {c.rule}<Svg size={14} stroke="#5A35C0" strokeWidth="2.4" style={{ flex: 'none', display: 'block' }}><path d="M6 9l6 6 6-6" /></Svg>
                                    </button>
                                    <button type="button" onClick={() => { setCourses(without(courses, i)); setEdit(null); setDish(null); setRuleOpen(null); setLast({ c, i }); }} aria-label="Remove course" style={s('width: 36px; height: 36px; flex: none; border: none; background: none; border-radius: 8px; display: flex; align-items: center; justify-content: center; padding: 0; cursor: pointer')}>
                                        <Svg size={18} stroke="#646C7A"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" /></Svg>
                                    </button>
                                </>
                            )}
                        </div>
                        {ruleOpen === i && (
                            <div style={s('display: flex; flex-direction: column; gap: 8px; padding: 0 6px 12px 0')}>
                                <span style={s('font-size: 13.9px; color: #646C7A')}>How is this course served?</span>
                                <div style={s('display: flex; gap: 6px; flex-wrap: wrap')}>
                                    {RULES.map((r) => <button key={r} type="button" onClick={() => { upd(i, { rule: r }); setRuleOpen(null); }} style={s(r === c.rule ? CHIP_VIOLET : CHIP_OFF)}>{r}</button>)}
                                </div>
                            </div>
                        )}
                        {c.dishes.map((d, j) => dish === i + '-' + j ? (
                            <div key={j} style={s('display: flex; flex-direction: column; gap: 14px; padding: 14px 6px 14px 0; border-top: 1px solid #F0EAE5')}>
                                <label style={s(LABEL)}>Dish name<input value={d.n} onChange={(e) => updDish(i, j, { n: e.target.value })} placeholder="e.g. Suya beef skewers" style={s(INPUT)} /></label>
                                <label style={s(LABEL)}>Description<span style={s(HINT)}>Key ingredients, how it's cooked</span><input value={d.d} onChange={(e) => updDish(i, j, { d: e.target.value })} placeholder="e.g. Peanut, scotch bonnet" style={s(INPUT)} /></label>
                                <div style={s('display: flex; flex-direction: column; gap: 8px')}>
                                    <span style={s('font-size: 16px; font-weight: 500; color: #40495C')}>Dietary <span style={s(HINT)}>Tap all that apply</span></span>
                                    <div style={s('display: flex; gap: 6px; flex-wrap: wrap')}>
                                        {DIET.map(([code, label]) => {
                                            const on = d.tags.includes(code);
                                            return <button key={code} type="button" onClick={() => updDish(i, j, { tags: DIET.map((q) => q[0]).filter((q) => (q === code ? !on : d.tags.includes(q))) })} style={s(on ? CHIP_GREEN : CHIP_OFF)}>{(on ? '✓ ' : '') + label}</button>;
                                        })}
                                    </div>
                                </div>
                                <div style={s('display: flex; justify-content: space-between; align-items: center')}>
                                    <button type="button" onClick={() => { upd(i, { dishes: without(c.dishes, j) }); setDish(null); setLast({ dish: d, i, j }); }} style={s(LINK)}>Remove dish</button>
                                    <button type="button" onClick={() => setDish(null)} style={s(DARK)}>Done</button>
                                </div>
                            </div>
                        ) : (
                            <button key={j} type="button" onClick={() => setDish(i + '-' + j)} aria-label="Edit dish" style={s("width: 100%; display: flex; gap: 10px; align-items: flex-start; padding: 12px 6px 12px 0; border: none; border-top: 1px solid #F0EAE5; background: none; text-align: left; font-family: 'DM Sans', sans-serif; color: #1D1D35; cursor: pointer")}>
                                <Svg size={16} fill="#CED3DB" stroke="none" style={{ flex: 'none', marginTop: 2 }}><circle cx="9" cy="6" r="1.6" /><circle cx="15" cy="6" r="1.6" /><circle cx="9" cy="12" r="1.6" /><circle cx="15" cy="12" r="1.6" /><circle cx="9" cy="18" r="1.6" /><circle cx="15" cy="18" r="1.6" /></Svg>
                                <span style={s('flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px')}>
                                    <b style={s('font-size: 15px')}>{d.n || 'New dish'}</b>
                                    {d.d && <span style={s('font-size: 13.9px; color: #646C7A')}>{d.d}</span>}
                                    <span style={s('display: flex; gap: 4px; flex-wrap: wrap; margin-top: 2px')}>
                                        {d.tags.map((t) => <span key={t} style={s('background: #E9F7F0; color: #04A777; border-radius: 100px; padding: 2px 8px; font-size: 12px; font-weight: 700')}>{t}</span>)}
                                        {!d.tags.length && <span style={s('border: 1px dashed #CED3DB; color: #646C7A; border-radius: 100px; padding: 1px 8px; font-size: 12px; font-weight: 700')}>+ Dietary</span>}
                                    </span>
                                </span>
                                <span style={s('flex: none; margin-top: 2px; display: flex')}><Pencil /></span>
                            </button>
                        ))}
                        {!c.dishes.length && (
                            <div style={s('border: 1.5px dashed #CED3DB; border-radius: 12px; padding: 12px 14px; margin: 4px 6px 8px 0; background: #F8F5F2; display: flex; flex-direction: column; gap: 2px')}>
                                <b style={s('font-size: 15px')}>No {(c.name || 'course').toLowerCase()}</b>
                                <span style={s('font-size: 13.9px; color: #646C7A')}>This course won't show on your menu. Add a dish to include it.</span>
                            </div>
                        )}
                        <button type="button" onClick={() => { upd(i, { dishes: [...c.dishes, { n: '', d: '', tags: [] }] }); setDish(i + '-' + c.dishes.length); }} style={s("width: 100%; text-align: left; padding: 10px 0; border: none; border-top: 1px solid #F0EAE5; background: none; font: 700 14px 'DM Sans', sans-serif; color: #F95738; cursor: pointer")}>+ Add a dish</button>
                    </div>
                ))}
                <button type="button" onClick={() => { setCourses([...courses, { name: 'New course', rule: 'Served to all', dishes: [] }]); setEdit(courses.length); }} style={s("align-self: flex-start; border: none; background: none; padding: 4px 0; font: 700 15px 'DM Sans', sans-serif; color: #1D1D35; cursor: pointer")}>+ Add a course</button>
                {last && (
                    <div role="status" style={s('position: sticky; bottom: 0; background: #1D1D35; color: #FFFFFF; border-radius: 12px; padding: 12px 14px; display: flex; justify-content: space-between; align-items: center; font-size: 14px')}>
                        <span>{(last.dish ? last.dish.n || 'Dish' : last.c.name) + ' removed'}</span>
                        <button type="button" onClick={undo} style={{ ...s(LINK), color: '#FFFFFF' }}>Undo</button>
                    </div>
                )}
            </div>
            <div style={s(FOOT)}><button type="button" onClick={() => go('done')} style={s(CTA)}>Add menu</button></div>
        </>
    );
}

// Not in the design file: a plain end screen so the test has a finish line
function Done({ menu, go }) {
    return (
        <div style={{ ...s(PAGE), alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 12 }}>
            <Svg size={56} stroke="#04A777"><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></Svg>
            <h1 style={s(H1)}>Menu added</h1>
            <p style={s(SUB)}>{menu.title} is saved to your menus.</p>
            <button type="button" onClick={() => go('start')} style={s(LINK)}>Start again</button>
        </div>
    );
}

const SCREENS = { start: Start, create: Create, talk: Talk, snap: Snap, read: Reading, edit: Editor, done: Done };

export default function App() {
    const [screen, setScreen] = useState('start');
    const [menu, setMenu] = useState(MENU);
    const [toast, setToast] = useState(null);
    const timer = useRef(null);
    const say = (m) => {
        clearTimeout(timer.current);
        setToast(m);
        timer.current = setTimeout(() => setToast(null), 2600);
    };
    const go = (to, nextMenu) => {
        if (nextMenu) setMenu(nextMenu);
        setToast(null);
        setScreen(to);
    };
    const Screen = SCREENS[screen];
    const tab = 'flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; border: none; background: none; padding: 0; color: #646C7A; font-size: 12.8px; cursor: pointer';
    return (
        <div className="stage">
            <div className="phone" style={s("width: 100%; max-width: 390px; max-height: 844px; position: relative; box-sizing: border-box; background: #FFFFFF; font-family: 'DM Sans', sans-serif; color: #1D1D35; display: flex; flex-direction: column; overflow: hidden")}>
                <div style={s('height: 56px; flex: none; padding: 0 16px 0 20px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #E6E9F0; background: #FFFFFF')}>
                    <button type="button" aria-label="yhangry" onClick={() => go('start')} style={s('border: none; background: none; padding: 0; cursor: pointer')}><Logo style={{ height: 26, display: 'block' }} /></button>
                    <button type="button" aria-label="Menu" onClick={() => say('Menu is outside this prototype')} style={s('cursor: pointer; width: 44px; height: 44px; border: none; background: none; display: flex; align-items: center; justify-content: flex-end; padding: 0')}><Svg size={26}><path d="M3 6h18M3 12h18M3 18h18" /></Svg></button>
                </div>
                <Screen key={screen} go={go} say={say} menu={menu} setMenu={setMenu} />
                <nav aria-label="Main" style={s('height: 64px; flex: none; padding-bottom: 12px; border-top: 1px solid #E6E9F0; background: #FFFFFF; display: flex')}>
                    <button type="button" onClick={() => say("No bookings yet. They'll show here once you're live.")} style={s(tab)}><Svg stroke="#646C7A" strokeWidth="1.6"><path d="M7 3v8M5 3v4a2 2 0 004 0V3M7 11v10M16 3c-2 2-2 6 0 8v10" /></Svg>Bookings</button>
                    <button type="button" onClick={() => say('Requests are outside this prototype')} style={s(tab)}><Svg stroke="#646C7A" strokeWidth="1.6"><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h4" /></Svg>Requests</button>
                    <button type="button" onClick={() => go('edit')} style={s(tab)}><Svg stroke="#646C7A" strokeWidth="1.6"><path d="M4 11h16v6a3 3 0 01-3 3H7a3 3 0 01-3-3z" /><path d="M2 11h20M9 4v3M12 4v3M15 4v3" /></Svg>Menus</button>
                </nav>
                {toast && <div style={s("position: absolute; left: 16px; right: 16px; bottom: 92px; z-index: 50; background: #1D1D35; color: #FFFFFF; border-radius: 12px; padding: 12px 16px; font: 500 14px/1.45 'DM Sans', sans-serif; box-shadow: 0 8px 24px rgba(16,24,40,0.18)")}>{toast}</div>}
            </div>
        </div>
    );
}
