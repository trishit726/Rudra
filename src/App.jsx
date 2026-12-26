import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AudioLines, Bell, CalendarDays, Check, ChevronDown, ChevronRight,
  Clock3, Dumbbell, Flame, Home, ListChecks, MoreHorizontal, Pause, Pencil,
  Phone, Play, Plus, Settings2, Sparkles, TrendingUp, X,
} from 'lucide-react';

const A = (folder, name) => `/rudra_asset_collection/${folder}/${name}.png`;

function PixelIntro({ onDone }) {
  const canvasRef = useRef(null);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const ctx = canvas.getContext('2d');
    const image = new Image();
    let frame = 0;
    let timer;
    let cancelled = false;
    let resizeObserver;

    const paint = () => {
      if (!canvas || !image.complete || !image.naturalWidth) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#18251a';
      ctx.fillRect(0, 0, rect.width, rect.height);
      // Fill the viewport like a full-bleed splash; crop the outer background evenly.
      const scale = Math.max(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
      const w = image.naturalWidth * scale;
      const h = image.naturalHeight * scale;
      ctx.drawImage(image, (rect.width - w) / 2, (rect.height - h) / 2, w, h);
    };

    image.onload = () => {
      paint();
      resizeObserver = new ResizeObserver(paint);
      resizeObserver.observe(canvas);
      timer = window.setTimeout(() => {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const tile = Math.max(8, Math.round(12 * dpr) / dpr);
        const cols = Math.ceil(rect.width / tile);
        const rows = Math.ceil(rect.height / tile);
        const cells = Array.from({ length: cols * rows }, (_, i) => i);
        for (let i = cells.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [cells[i], cells[j]] = [cells[j], cells[i]];
        }
        const batch = Math.max(24, Math.ceil(cells.length / 34));
        const dissolve = () => {
          for (let n = 0; n < batch && frame < cells.length; n++, frame++) {
            const cell = cells[frame];
            const x = (cell % cols) * tile;
            const y = Math.floor(cell / cols) * tile;
            ctx.clearRect(x, y, tile + 1, tile + 1);
            ctx.fillStyle = '#18251a';
            ctx.fillRect(x, y, tile, tile);
          }
          if (frame < cells.length && !cancelled) requestAnimationFrame(dissolve);
          else if (!cancelled) {
            setLeaving(true);
            window.setTimeout(onDone, 420);
          }
        };
        requestAnimationFrame(dissolve);
      }, 850);
    };
    image.src = A('image_4', 'rudra_full_logo_lockup');
    return () => {
      cancelled = true;
      clearTimeout(timer);
      resizeObserver?.disconnect();
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [onDone]);

  return (
    <div className={`pixel-intro ${leaving ? 'pixel-intro--leaving' : ''}`} aria-label="Rudra">
      <canvas ref={canvasRef} />
      <span className="intro-caption">STEADY WORK. STRONGER DAYS.</span>
    </div>
  );
}

function WovenTrackerBanner() {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const activity = [1,0,1,1,0,0,0, 0,1,0,1,1,0,0, 1,1,0,1,0,1,0, 1,0,0,1,0,0,1, 1,1,0,1,0,1,0, 0,1,1,0,1,1,0, 1,0,1,0,0,1,0, 1,1,0,0,1,0,1, 0,1,1,1,0,0,1, 1,0,1,0,1,0,0, 1,1,0,1,0,1,0, 0,1,0,1,1,0,1, 1,0,1,0,1,0,1, 1,1,0,0,1,0,1, 0,1,0,1,0,1,0, 1,1,0,1,0,0,1];

  return (
    <section className="consistency-card" aria-labelledby="consistency-title">
      <div className="consistency-content">
        <div className="consistency-title"><CalendarDays size={31}/><div><h2 id="consistency-title">Consistency Tracker</h2><p>Your workout activity over the last 4 weeks.</p></div></div>
        <div className="consistency-chart" aria-label="Activity by weekday across the last four weeks">
          <div className="consistency-week-labels"><span aria-hidden="true" />{Array.from({length:4},(_,week)=><span key={week}>Week {week+1}</span>)}</div>
          {Array.from({length:4},(_,block)=><div className="consistency-week" key={block} aria-label={`Activity block ${block+1}`}>
            <div className="consistency-days">{days.map((day,index)=><span key={index}>{day}</span>)}</div>
            <div className="consistency-cells">{Array.from({length:28},(_,cell)=>{
              const value=activity[block*28+cell];
              return <i key={cell} className={value?`heat heat-${((block*28+cell)%3)+1}`:'heat'} />;
            })}</div>
          </div>)}
        </div>
        <div className="consistency-score"><small>This Month</small><strong>86%</strong><span>Consistency</span></div>
      </div>
      <div className="tracker-art" aria-hidden="true">
        <img className="tracker-landscape" src={A('image_3','consistency_pixel_landscape')} alt="" />
        <img className="tracker-tree tracker-tree-left" src={A('image_3','consistency_tree_illustration')} alt="" />
        <img className="tracker-tree tracker-tree-right" src={A('image_3','consistency_tree_illustration')} alt="" />
      </div>
    </section>
  );
}

function Header({ page, setPage }) {
  const nav = [
    ['home', 'Home', Home], ['workouts', 'Workouts', Dumbbell], ['plan', 'Plan', CalendarDays], ['voice', 'Voice Agent', AudioLines],
  ];
  return (
    <header className="topbar">
      <button className="brand" onClick={() => setPage('home')} aria-label="Rudra home">
        <img src={A('image_1', 'brand_logo')} alt="Rudra" />
      </button>
      <nav className="main-nav" aria-label="Main navigation">
        {nav.map(([id, label, Icon]) => (
          <button key={id} className={`nav-item ${page === id ? 'is-active' : ''}`} onClick={() => setPage(id)}>
            <Icon size={19} strokeWidth={2.1} /> <span>{label}</span>
          </button>
        ))}
      </nav>
      <div className="top-actions">
        <button className="icon-button notification-button" aria-label="Notifications"><Bell size={19} /><i /></button>
        <button className="avatar-button" aria-label="Profile"><img src={A('image_3', 'header_avatar')} alt="Trishit" /></button>
      </div>
    </header>
  );
}

function SectionHeader({ eyebrow, title, subtitle, art, children }) {
  return (
    <section className="section-hero">
      {art && <img className="section-hero-art" src={art} alt="" />}
      <div className="section-hero-copy">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{subtitle}</p>
        {children}
      </div>
      <div className="hero-ticks" aria-hidden="true"><i /><i /><i /></div>
    </section>
  );
}

const exercises = [
  { name: 'Bench Press', muscle: 'Chest', sprite: A('image_1', 'bench_press_sprite'), sets: [{ weight: 62.5, reps: 8, done: true }, { weight: 62.5, reps: 8, done: true }, { weight: 65, reps: 6, done: false }] },
  { name: 'Shoulder Press', muscle: 'Shoulders', sprite: A('image_1', 'shoulder_press_sprite'), sets: [{ weight: 20, reps: 12, done: true }, { weight: 20, reps: 10, done: false }, { weight: 22.5, reps: 8, done: false }] },
  { name: 'Dips', muscle: 'Chest · Triceps', sprite: A('image_1', 'dips_sprite'), sets: [{ weight: 'BW', reps: 15, done: false }, { weight: 'BW', reps: 12, done: false }, { weight: 'BW', reps: 10, done: false }] },
];

function StatCard({ icon: Icon, number, label, tone }) {
  return <div className="stat-card"><span className={`stat-icon ${tone || ''}`}><Icon size={22} /></span><strong>{number}</strong><small>{label}</small></div>;
}

function HomePage({ setPage }) {
  const quickExercises = [
    ['Bench Press', '4 sets × 8–12', A('image_3','bench_press_sprite')],
    ['Shoulder Press', '3 sets × 8–12', A('image_3','shoulder_press_sprite')],
    ['Dips', '3 sets × 10–15', A('image_3','dips_sprite')],
    ['Lateral Raise', '3 sets × 12–15', A('image_3','lateral_raise_sprite')],
    ['Triceps Pushdown', '3 sets × 12–15', A('image_3','triceps_pushdown_sprite')],
  ];
  return (
    <main className="page-wrap home-page">
      <div className="welcome-row">
        <div><p className="welcome-line">Good evening, Trishit</p><h1>Let’s train today.</h1><p className="welcome-sub">A small, consistent effort builds a stronger you.</p><div className="hero-ticks"><i/><i/><i/></div></div>
        <div className="stats-row">
          <StatCard icon={Flame} number="12" label={<>Day Streak</>} tone="fire" />
          <StatCard icon={Dumbbell} number="4" label={<>Workouts<br/>This Week</>} />
          <StatCard icon={Clock3} number="3.2h" label={<>Total Time</>} />
        </div>
      </div>
      <div className="home-grid">
        <div className="home-main-column">
          <button className="home-banner image-banner" onClick={() => setPage('workouts')} aria-label="Open today's workout">
            <img src={A('image_3','home_hero_landscape_person')} alt="Stay consistent, get stronger" />
          </button>
          <div className="section-title-row">
            <div><h2>Today’s Workout</h2><p>Push Day · 5 exercises · ~ 50 min</p></div>
            <button className="pill-button" onClick={() => setPage('plan')}><CalendarDays size={18}/> View Plan</button>
          </div>
          <div className="quick-exercises">
            {quickExercises.map(([name, sub, sprite]) => <button className="quick-exercise" key={name} onClick={() => setPage('workouts')}><div className="quick-sprite"><img src={sprite} alt="" /></div><strong>{name}</strong><span>{sub}</span></button>)}
          </div>
        </div>
        <aside className="home-side-column">
          <button className="voice-promo" onClick={() => setPage('voice')}>
            <div className="voice-promo-copy"><AudioLines size={25}/><div><h3>Rudra Agent</h3><span>Your AI fitness companion</span></div></div>
            <p>Get calls, reminders and personalized coaching in your voice, on your schedule.</p>
            <span className="dark-cta"><Phone size={16} fill="currentColor"/> Set a Voice Agent <ChevronRight size={18}/></span>
            <img className="voice-promo-art" src={A('image_3','agent_headphone_illustration')} alt="" />
          </button>
          <div className="progress-card card-surface">
            <div className="progress-heading"><div><span className="bar-icon"><TrendingUp size={21}/></span><h3>Your Progress</h3></div><div className="range-pills"><button className="selected">This Week</button><button>This Month</button><button>All Time</button></div></div>
            <div className="progress-summary"><strong>↑ 12%</strong><span>vs. last week</span></div>
            <img className="progress-art" src={A('image_3','progress_chart_art')} alt="Weekly progress chart" />
            <div className="progress-metrics"><div><span>◈</span><small>Volume</small><b>12,450 kg</b></div><div><span>▱</span><small>Total Reps</small><b>12,450</b></div><div><Clock3 size={19}/><small>Time</small><b>3.2 h</b></div></div>
          </div>
        </aside>
      </div>
      <WovenTrackerBanner />
    </main>
  );
}

function WorkoutsPage() {
  const [rows, setRows] = useState(exercises);
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [selected, setSelected] = useState('Push Day');
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  const clock = `${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;
  const updateSet = (exerciseIndex, setIndex, field, delta) => setRows(current => current.map((exercise, ei) => ei !== exerciseIndex ? exercise : ({ ...exercise, sets: exercise.sets.map((set, si) => si !== setIndex ? set : ({ ...set, [field]: typeof set[field] === 'number' ? Math.max(field === 'weight' ? 0 : 1, set[field] + delta) : set[field] })) })));
  const toggleSet = (exerciseIndex, setIndex) => setRows(current => current.map((exercise, ei) => ei !== exerciseIndex ? exercise : ({ ...exercise, sets: exercise.sets.map((set, si) => si === setIndex ? { ...set, done: !set.done } : set) })));
  return (
    <main className="page-wrap section-page workouts-page">
      <SectionHeader eyebrow="WORKOUTS" title="Train. Track. Progress." subtitle="Log your exercises, sets and weights with focus." art={A('image_1','workout_hero_landscape')} />
      <div className="workout-layout">
        <section className="workout-log card-surface">
          <div className="workout-log-header"><button className="select-pill" onClick={() => setSelected(selected === 'Push Day' ? 'Pull Day' : 'Push Day')}>{selected} <ChevronDown size={16}/></button><span>5 Exercises · ~ 50 min</span><button className="pill-button"><Pencil size={15}/> Edit</button></div>
          <div className="table-labels"><span>Exercise</span><span>Set</span><span>Weight (kg)</span><span>Reps</span><span>Done</span></div>
          {rows.map((exercise, ei) => <article className="exercise-row" key={exercise.name}>
            <div className="exercise-identity"><span className="drag-dots">⠿</span><img src={exercise.sprite} alt=""/><div><h3>{exercise.name}</h3><small>{exercise.muscle}</small></div></div>
            <div className="sets-stack">{exercise.sets.map((set,si)=><div className="set-line" key={si}><span className="set-number">{si+1}</span><div className="stepper"><button onClick={()=>updateSet(ei,si,'weight',-2.5)} aria-label={`Reduce ${exercise.name} weight`}>−</button><b>{set.weight}</b><button onClick={()=>updateSet(ei,si,'weight',2.5)} aria-label={`Increase ${exercise.name} weight`}>+</button></div><div className="stepper reps-stepper"><button onClick={()=>updateSet(ei,si,'reps',-1)} aria-label={`Reduce ${exercise.name} reps`}>−</button><b>{set.reps}</b><button onClick={()=>updateSet(ei,si,'reps',1)} aria-label={`Increase ${exercise.name} reps`}>+</button></div><button className={`set-check ${set.done?'checked':''}`} onClick={()=>toggleSet(ei,si)} aria-label={set.done?'Mark set incomplete':'Mark set complete'}>{set.done&&<Check size={16}/>}</button></div>)}</div>
            <button className="row-more" aria-label={`More ${exercise.name} options`}><MoreHorizontal size={20}/></button>
          </article>)}
          <button className="add-exercise"><Plus size={17}/> Add Exercise</button>
        </section>
        <aside className="workout-sidebar">
          <div className="timer-card card-surface"><div><img src={A('image_1','timer_icon')} alt=""/><strong>{clock}</strong></div><button className="timer-play" onClick={()=>setRunning(!running)} aria-label={running?'Pause workout timer':'Start workout timer'}>{running?<Pause size={21} fill="currentColor"/>:<Play size={21} fill="currentColor"/>}</button><button className="icon-button"><MoreHorizontal/></button></div>
          <div className="exercise-library card-surface"><div className="library-heading"><div><img src={A('image_1','exercise_section_icon')} alt=""/><h2>Exercises</h2></div><button className="small-add"><Plus size={15}/> Add Exercise</button></div>
            {[
              ['Lateral Raise','Shoulders · 3 Sets',A('image_1','lateral_raise_sprite')],['Triceps Pushdown','Triceps · 3 Sets',A('image_1','triceps_pushdown_sprite')],['Bicep Curl','Biceps · 3 Sets',A('image_1','bicep_curl_sprite')],['Squat','Legs · 3 Sets',A('image_1','squat_sprite')],['Deadlift','Back · 3 Sets',A('image_1','deadlift_sprite')],
            ].map(([name,meta,img])=><button className="library-item" key={name}><img src={img} alt=""/><span><strong>{name}</strong><small>{meta}</small></span><ChevronRight size={17}/></button>)}
          </div>
        </aside>
      </div>
    </main>
  );
}

const planDays = [
  { day: 'Mon', type: 'Push', icon: A('image_5','weekly_push_icon') }, { day: 'Tue', type: 'Pull', icon: A('image_5','weekly_pull_icon') }, { day: 'Wed', type: 'Legs', icon: A('image_5','weekly_legs_icon') }, { day: 'Thu', type: 'Push', icon: A('image_5','weekly_push_icon') }, { day: 'Fri', type: 'Pull', icon: A('image_5','weekly_pull_icon') }, { day: 'Sat', type: 'Legs', icon: A('image_5','weekly_legs_icon') }, { day: 'Sun', type: 'Rest', icon: A('image_5','weekly_rest_icon') },
];
const planExercises = [
  ['Squat','Quads · Glutes',A('image_5','squat_sprite'),'4 × 6–8','2–3 min'],['Deadlift','Hamstrings · Back',A('image_5','deadlift_sprite'),'3 × 5–6','2–3 min'],['Leg Press','Quads',A('image_5','leg_press_sprite'),'3 × 10–12','1–2 min'],['Leg Extension','Quads',A('image_5','leg_extension_sprite'),'3 × 12–15','1–2 min'],['Leg Curl','Hamstrings',A('image_5','leg_curl_sprite'),'3 × 12–15','1–2 min'],
];
function PlanPage() {
  const [activeDay, setActiveDay] = useState(2);
  const [planType, setPlanType] = useState('PPL (6-Day Split)');
  return (
    <main className="page-wrap section-page plan-page">
      <SectionHeader eyebrow="PLAN" title="Your Training Plan." subtitle="Build, customize and stay consistent with a plan that fits you." art={A('image_5','plan_hero_landscape_person')} />
      <div className="plan-layout">
        <div className="plan-main-column">
          <section className="weekly-plan card-surface">
            <div className="plan-card-heading"><div className="heading-with-icon"><CalendarDays/><div><h2>Weekly Plan</h2><p>Your current training split and schedule.</p></div></div><div className="plan-card-actions"><button className="select-pill" onClick={()=>setPlanType(planType==='PPL (6-Day Split)'?'Upper / Lower':'PPL (6-Day Split)')}>{planType}<ChevronDown size={15}/></button><button className="pill-button"><Pencil size={15}/> Edit Plan</button></div></div>
            <div className="week-strip">{planDays.map((d,i)=><button className={`week-day ${activeDay===i?'selected':''}`} key={d.day} onClick={()=>setActiveDay(i)}><b>{d.day}</b><span>{d.type}</span><img src={d.icon} alt=""/></button>)}</div>
          </section>
          <section className="day-plan card-surface">
            <div className="day-plan-heading"><div className="heading-with-icon"><Dumbbell/><div><h2>{planDays[activeDay].day === 'Wed' ? 'Wednesday' : ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'][activeDay]} — {planDays[activeDay].type}</h2><p>{planDays[activeDay].type==='Rest'?'Recover, reset and get ready for the week.':'Train with steady form and intention.'}</p></div></div><span className="duration-chip"><Clock3 size={15}/> ~ 55 min</span><button className="pill-button"><Pencil size={15}/> Edit Day</button></div>
            <div className="plan-table-head"><span>Exercise</span><span>Sets × Reps</span><span>Rest</span><span/></div>
            {planDays[activeDay].type==='Rest' ? <div className="rest-state"><img src={A('image_5','weekly_rest_icon')} alt=""/><strong>A day to recover.</strong><span>Rest is part of the plan.</span></div> : planExercises.map(([name,muscle,img,sets,rest])=><div className="plan-exercise-row" key={name}><span className="plan-exercise-name"><i className="drag-dots">⠿</i><img src={img} alt=""/><span><b>{name}</b><small>{muscle}</small></span></span><button className="plan-value">{sets}<ChevronDown size={14}/></button><button className="plan-value"><Clock3 size={14}/>{rest}<ChevronDown size={14}/></button><button className="icon-button"><MoreHorizontal size={19}/></button></div>)}
            <button className="add-exercise"><Plus size={17}/> Add Exercise</button>
          </section>
        </div>
        <aside className="plan-sidebar card-surface"><div className="sidebar-heading"><span className="stack-icon">▱</span><div><h2>Plan Templates</h2><p>Ready-made training splits you can use or customize.</p></div></div>
          {[
            ['Push Pull Legs (PPL)','6 days · Strength & Hypertrophy',A('image_5','plan_template_ppl_illustration'),true],['Upper / Lower','4 days · Balanced & Sustainable',A('image_5','plan_template_upper_lower_illustration'),false],['Full Body','3 days · General Fitness',A('image_5','plan_template_full_body_illustration'),false],
          ].map(([name,sub,img,current])=><button className={`template-item ${current?'current':''}`} key={name}><img src={img} alt=""/><span><b>{name}</b><small>{sub}</small></span>{current?<em>Current</em>:<ChevronRight size={18}/>}</button>)}
          <button className="build-plan-card"><img src={A('image_5','build_plan_icon')} alt=""/><span><b>Build Your Own Plan</b><small>Create a custom split, set days, and add your own exercises.</small></span><span className="build-arrow"><ChevronRight/></span></button>
        </aside>
      </div>
    </main>
  );
}

const flowSeed = [
  { id:'gym', title:'Gym Session', time:'Daily · 7:00 AM', icon:A('image_2','active_flow_gym_icon'), active:true },
  { id:'meal', title:'Protein Intake', time:'Daily · 1:00 PM', icon:A('image_2','active_flow_meal_icon'), active:true },
  { id:'check', title:'Workout Check', time:'Daily · 8:00 PM', icon:A('image_2','active_flow_check_icon'), active:true },
];

function CallReminderSetup() {
  const [phone, setPhone] = useState('');
  const [reminderType, setReminderType] = useState('gym');
  const [reminderTime, setReminderTime] = useState('07:00');
  const [timezone] = useState(() => Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata');
  const [consent, setConsent] = useState(false);
  const [reminders, setReminders] = useState([]);
  const [apiReady, setApiReady] = useState(false);
  const [apiOnline, setApiOnline] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  const readResponse = async (response) => {
    const data = response.status === 204 ? {} : await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.detail || 'The request could not be completed.');
    return data;
  };
  const refresh = async () => {
    const [healthResponse, listResponse] = await Promise.all([fetch('/api/health'), fetch('/api/reminders')]);
    const health = await readResponse(healthResponse);
    const list = await readResponse(listResponse);
    setApiOnline(true);
    setApiReady(health.voice_agent_ready);
    setReminders(list.reminders || []);
  };

  useEffect(() => {
    let mounted = true;
    Promise.all([fetch('/api/health'), fetch('/api/reminders')]).then(async ([healthResponse, listResponse]) => {
      const [health, list] = await Promise.all([readResponse(healthResponse), readResponse(listResponse)]);
      if (mounted) {
        setApiOnline(true);
        setApiReady(health.voice_agent_ready);
        setReminders(list.reminders || []);
      }
    }).catch(() => { if (mounted) setApiOnline(false); });
    return () => { mounted = false; };
  }, []);

  const saveReminder = async (event) => {
    event.preventDefault();
    if (!consent) return setMessage('Opt in to calls before saving this reminder.');
    setBusy(true); setMessage('');
    try {
      await readResponse(await fetch('/api/reminders', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({phone,reminder_type:reminderType,reminder_time:reminderTime,timezone,consent}),
      }));
      await refresh();
      setMessage(apiReady ? 'Reminder saved. Rudra will call at the time you chose.' : 'Reminder saved. Add the Indus Voice Agent and phone connection values before calls can start.');
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  };

  const placeTestCall = async () => {
    if (!consent) return setMessage('Opt in to calls before placing a test call.');
    if (!window.confirm(`Place a real call now to ${phone}?`)) return;
    setBusy(true); setMessage('');
    try {
      const result = await readResponse(await fetch('/api/calls/test', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({phone,reminder_type:reminderType,reminder_time:reminderTime,timezone,consent,confirm_call:true}),
      }));
      setMessage(`Call started. Attempt ID: ${result.attempt_id}`);
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  };

  const toggleReminder = async (reminder) => {
    setBusy(true); setMessage('');
    try {
      await readResponse(await fetch(`/api/reminders/${reminder.id}?active=${!reminder.active}`, {method:'PATCH'}));
      await refresh();
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  };
  const removeReminder = async (id) => {
    setBusy(true); setMessage('');
    try {
      await readResponse(await fetch(`/api/reminders/${id}`, {method:'DELETE'}));
      await refresh();
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  };

  return (
    <section className="call-setup card-surface">
      <div className="call-setup-heading"><div><span className="eyebrow">PHONE REMINDERS</span><h2>Set up your calling routine</h2><p>Choose a number and a time. Rudra will call only after you opt in.</p></div><span className={`api-status ${apiReady?'ready':apiOnline?'needs-setup':'offline'}`}><i />{apiReady?'Calling ready':apiOnline?'Indus setup needed':'Reminder service offline'}</span></div>
      {!apiReady&&<div className="indus-setup-note"><Phone size={18}/><p><b>{apiOnline?'Finish Indus calling setup':'Start the local reminder service first'}</b><span>{apiOnline?'Set up the outbound agent and phone connection in Indus, then add the required IDs to the project .env.':'Run the Python reminder API beside Vite. See the Indus setup notes for the exact values and locations.'}</span></p><a href="/indus-outbound-setup.md" target="_blank" rel="noreferrer">Setup guide <ChevronRight size={15}/></a></div>}
      <form className="reminder-form" onSubmit={saveReminder}>
        <label className="reminder-field phone-field"><span>Phone number</span><input type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" value={phone} onChange={event=>setPhone(event.target.value)} required /></label>
        <label className="reminder-field"><span>Reminder</span><select value={reminderType} onChange={event=>setReminderType(event.target.value)}><option value="gym">Gym session</option><option value="protein">Protein / nutrition habit</option></select></label>
        <label className="reminder-field"><span>Call time</span><input type="time" value={reminderTime} onChange={event=>setReminderTime(event.target.value)} required /></label>
        <div className="reminder-field timezone-field"><span>Timezone</span><b>{timezone}</b></div>
        <label className="call-consent"><input type="checkbox" checked={consent} onChange={event=>setConsent(event.target.checked)} /><span>I agree Rudra can call this number at the time I set. I can pause or delete the reminder anytime.</span></label>
        <div className="reminder-actions"><button className="save-button" type="submit" disabled={busy||!apiOnline}>{busy?'Saving…':'Save daily reminder'}</button><button className="test-call" type="button" onClick={placeTestCall} disabled={busy||!apiOnline||!apiReady}><Phone size={15}/> Place test call now</button></div>
      </form>
      {message&&<p className="call-message" role="status">{message}</p>}
      <div className="saved-reminders"><h3>Your reminders</h3>{reminders.length===0?<p className="empty-reminders">No reminders saved yet.</p>:reminders.map(reminder=><div className={`saved-reminder ${reminder.active?'':'paused'}`} key={reminder.id}>
        <span className="reminder-kind-icon">{reminder.reminder_type==='gym'?<Dumbbell size={18}/>:<Flame size={18}/>}</span><span className="saved-reminder-copy"><b>{reminder.reminder_type==='gym'?'Gym session':'Protein / nutrition'}</b><small>Daily at {reminder.reminder_time} · {reminder.timezone} · {reminder.phone}</small></span>
        <button className={`switch ${reminder.active?'on':''}`} role="switch" aria-checked={reminder.active} aria-label={`${reminder.active?'Pause':'Resume'} reminder`} disabled={busy} onClick={()=>toggleReminder(reminder)}><i/></button><button className="icon-button" aria-label="Delete reminder" disabled={busy} onClick={()=>removeReminder(reminder.id)}><X size={17}/></button>
      </div>)}</div>
    </section>
  );
}

function VoicePage() {
  const [flows, setFlows] = useState(flowSeed);
  const [notice, setNotice] = useState(false);
  const toggleFlow = id => setFlows(items=>items.map(item=>item.id===id?{...item,active:!item.active}:item));
  return (
    <main className="page-wrap section-page voice-page">
      <SectionHeader eyebrow="OUTBOUND VOICE AGENT" title="Design your fitness agent." subtitle="Build a personalized calling routine with a visual flow." art={A('image_2','voice_agent_hero_landscape')} />
      <CallReminderSetup />
      <div className="voice-layout">
        <aside className="voice-blocks card-surface"><div className="sidebar-heading"><Settings2/><div><h2>Build & Configure</h2><p>Add blocks to create your voice agent.</p></div></div>
          {[
            ['Call Trigger','When should Rudra call you?',A('image_2','call_trigger_icon')],['Reminder','What to remind you about?',A('image_2','reminder_icon')],['Ask / Check','What should Rudra ask?',A('image_2','ask_check_icon')],['Condition','Ask follow-up based on your reply',A('image_2','condition_icon')],['Action','What to do next (encourage, reschedule)',A('image_2','action_icon')],
          ].map(([title,desc,img])=><button className="block-item" key={title}><img src={img} alt=""/><span><b>{title}</b><small>{desc}</small></span><MoreHorizontal size={17}/></button>)}
          <button className="add-custom"><Plus size={17}/> Add Custom Block</button>
        </aside>
        <section className="flow-canvas card-surface"><div className="flow-toolbar"><div className="flow-tabs"><button className="active"><Settings2 size={17}/> Workflow</button><button><Settings2 size={17}/> Configuration</button></div><div className="flow-actions"><button className="icon-button" aria-label="Undo">↶</button><button className="icon-button" aria-label="Redo">↷</button><button className="icon-button" aria-label="Expand">⤢</button><button className="save-button" onClick={()=>setNotice(true)}><Check size={16}/> Save</button></div></div>
          <div className="flow-grid">
            <div className="canvas-tools"><button>⚙</button><button>＋</button><button>−</button><button>⛶</button></div>
            <div className="flow-node trigger-node"><img src={A('image_2','workflow_trigger_icon')} alt=""/><span><b>Call Trigger</b><small>Every day at 7:00 AM</small></span><MoreHorizontal size={17}/></div><i className="connector connector-one"/>
            <div className="flow-node reminder-node"><img src={A('image_2','workflow_reminder_icon')} alt=""/><span><b>Reminder</b><small>Gym Session</small></span><MoreHorizontal size={17}/></div><i className="connector connector-two"/>
            <div className="flow-node ask-node"><img src={A('image_2','workflow_chat_icon')} alt=""/><span><b>Ask / Check</b><small>Did you go to the gym today?</small></span><MoreHorizontal size={17}/></div><i className="connector connector-three"/>
            <div className="condition-node"><img src={A('image_2','workflow_condition_icon')} alt=""/><b>Condition</b></div><i className="branch branch-left"/><i className="branch branch-right"/>
            <div className="branch-label yes-label">Yes</div><div className="branch-label no-label">No</div>
            <div className="flow-node action-node action-left"><img src={A('image_2','workflow_success_icon')} alt=""/><span><b>Action</b><small>Great! Keep it up.</small></span><MoreHorizontal size={17}/></div>
            <div className="flow-node action-node action-right"><img src={A('image_2','workflow_followup_icon')} alt=""/><span><b>Action</b><small>Motivate & set a follow-up call at 6:00 PM.</small></span><MoreHorizontal size={17}/></div>
          </div>
        </section>
        <aside className="agent-side-column"><section className="agent-preview card-surface"><div className="agent-preview-heading"><AudioLines/><div><h2>Agent Preview</h2><p>See how Rudra will call you.</p></div><button className="test-call" onClick={()=>setNotice(true)}><Play size={14}/> Test Call</button></div><img src={A('image_2','voice_waveform')} alt="Voice waveform"/><blockquote>“Good morning! Did you go to the gym today?”</blockquote><div className="audio-player"><button onClick={()=>setNotice(true)} aria-label="Play sample"><Play size={16} fill="currentColor"/></button><span>0:00</span><i><b/></i><span>0:05</span></div></section>
          <section className="active-flows card-surface"><div className="active-flows-heading"><div><span className="stack-icon">▱</span><h2>Your Active Flows ({flows.filter(f=>f.active).length})</h2></div><button onClick={()=>setNotice(true)}><Plus size={16}/> New Flow</button></div>{flows.map(flow=><div className="active-flow" key={flow.id}><img src={flow.icon} alt=""/><span><b>{flow.title}</b><small>{flow.time}</small></span><button className={`switch ${flow.active?'on':''}`} role="switch" aria-checked={flow.active} aria-label={`Toggle ${flow.title}`} onClick={()=>toggleFlow(flow.id)}><i/></button><button className="icon-button"><MoreHorizontal size={18}/></button></div>)}</section>
        </aside>
      </div>
      {notice&&<div className="modal-backdrop" onClick={()=>setNotice(false)}><div className="coming-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setNotice(false)} aria-label="Close"><X size={19}/></button><span className="modal-spark"><Sparkles size={24}/></span><h2>Visual flow preview</h2><p>The workflow blocks are a design preview. Use the phone reminder setup above to save a schedule or place a confirmed test call.</p><button className="dark-cta modal-ok" onClick={()=>setNotice(false)}>Got it</button></div></div>}
    </main>
  );
}

function App() {
  const [page, setPage] = useState('home');
  const [intro, setIntro] = useState(true);
  const finishIntro = useMemo(() => () => setIntro(false), []);
  return <div className="app-shell"><Header page={page} setPage={setPage}/>{page==='home'?<HomePage setPage={setPage}/>:page==='workouts'?<WorkoutsPage/>:page==='plan'?<PlanPage/>:<VoicePage/>}{intro&&<PixelIntro onDone={finishIntro}/>}</div>;
}

export default App;
