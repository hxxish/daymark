import { useMemo, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, BookOpen, CalendarDays, Check,
  CheckCheck, ChevronDown, ChevronLeft, ChevronRight, Circle, CircleHelp, Command,
  CreditCard, Flame, Focus, Goal, House, Inbox, LayoutGrid, Lightbulb, ListTodo,
  MoreHorizontal, Moon, Plus, Search, Settings2, Sparkles, Sun, Target, Wallet,
  X, Zap
} from "lucide-react";

type Task = { id: number; title: string; time: string; tag: string; done: boolean; priority?: boolean };
type Section = "Today" | "Tasks" | "Money" | "Routines" | "Goals" | "Vault" | "Insights";

const initialTasks: Task[] = [
  { id: 1, title: "Review this week's priorities", time: "09:00", tag: "Personal", done: true },
  { id: 2, title: "Finish the product roadmap", time: "10:30", tag: "Work", done: false, priority: true },
  { id: 3, title: "Move money into savings", time: "13:00", tag: "Finance", done: false },
  { id: 4, title: "Read for 20 minutes", time: "20:30", tag: "Growth", done: false },
];

const navItems: { label: Section; icon: typeof House }[] = [
  { label: "Today", icon: House }, { label: "Tasks", icon: ListTodo },
  { label: "Money", icon: Wallet }, { label: "Routines", icon: Flame },
  { label: "Goals", icon: Target }, { label: "Vault", icon: BookOpen },
  { label: "Insights", icon: Activity },
];

function App() {
  const [active, setActive] = useState<Section>("Today");
  const [tasks, setTasks] = useState(initialTasks);
  const [quickOpen, setQuickOpen] = useState(false);
  const [quickText, setQuickText] = useState("");
  const [quickType, setQuickType] = useState("Task");
  const [dark, setDark] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const [notice, setNotice] = useState("");

  const completed = tasks.filter(t => t.done).length;
  const progress = Math.round((completed / Math.max(tasks.length, 1)) * 100);
  const dateLabel = useMemo(() => new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" }).format(new Date()), []);

  const toggleTask = (id: number) => setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const addQuick = () => {
    if (!quickText.trim()) return;
    if (quickType === "Task") setTasks(prev => [...prev, { id: Date.now(), title: quickText.trim(), time: "Anytime", tag: "Personal", done: false }]);
    setNotice(quickType === "Task" ? "Task added to your day." : `${quickType} captured. Connect your account to save it permanently.`);
    setQuickText(""); setQuickOpen(false); window.setTimeout(() => setNotice(""), 3200);
  };

  return (
    <div className={dark ? "app dark" : "app light"}>
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><span>d</span></div><span className="brand-name">daymark<span className="brand-dot">.</span></span></div>
        <div className="workspace"><div className="avatar">Y</div><div className="workspace-copy"><strong>Your space</strong><span>Personal workspace</span></div><ChevronDown size={15}/></div>
        <div className="nav-label">WORKSPACE</div>
        <nav>{navItems.map(({ label, icon: Icon }) => <button key={label} className={`nav-item ${active === label ? "selected" : ""}`} onClick={() => setActive(label)}><Icon size={18}/><span>{label}</span>{label === "Tasks" && <small>{tasks.filter(t => !t.done).length}</small>}</button>)}</nav>
        <div className="sidebar-bottom">
          <div className="upgrade-card"><div className="upgrade-icon"><Sparkles size={16}/></div><strong>Make room for more.</strong><p>Unlock deeper insights as your life grows.</p><button onClick={() => setNotice("Pro plans will be available at launch.")}>Explore Daymark Pro <ArrowUpRight size={14}/></button></div>
          <button className="nav-item"><Settings2 size={18}/><span>Settings</span></button>
          <div className="profile-row"><div className="profile-avatar">Y</div><div className="profile-copy"><strong>Your profile</strong><span>Free plan</span></div><MoreHorizontal size={18}/></div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="crumb"><span>Workspace</span><ChevronRight size={14}/><strong>{active}</strong></div>
          <div className="top-actions"><button className="icon-button search-button" onClick={() => setNotice("Search is coming in the next build.")}><Search size={17}/><span>Search</span><kbd>⌘ K</kbd></button><button className="icon-button" aria-label="Notifications" onClick={() => setNotice("You're all caught up.")}><Bell size={17}/></button><button className="icon-button" aria-label="Toggle theme" onClick={() => setDark(!dark)}>{dark ? <Sun size={17}/> : <Moon size={17}/>}</button><div className="top-avatar">Y</div></div>
        </header>

        <div className="content">
          {active === "Today" ? <>
            <section className="welcome-row">
              <div><div className="eyebrow"><span className="live-dot"/> YOUR PERSONAL SPACE <span className="eyebrow-separator">/</span> {dateLabel.toUpperCase()}</div><h1>A little more <em>intentional.</em></h1><p className="subtitle">A clear view of what matters, and room to make it happen.</p></div>
              <button className="date-button"><CalendarDays size={16}/>{dateLabel}<ChevronDown size={14}/></button>
            </section>

            <section className="focus-banner">
              <div className="focus-orb"><Focus size={22}/></div>
              <div className="focus-copy"><span className="focus-kicker">A MOMENT TO FOCUS</span><strong>Make progress, not pressure.</strong><p>Choose one meaningful thing. Give it your attention.</p></div>
              <button className="focus-action" onClick={() => setActive("Tasks")}>Find your focus <ArrowUpRight size={15}/></button>
              <div className="focus-decoration">✳</div>
            </section>

            <section className="stats-grid">
              <article className="stat-card"><div className="stat-head"><span>Daily progress</span><span className="stat-icon green"><CheckCheck size={16}/></span></div><div className="stat-value">{completed}<small> / {tasks.length}</small></div><div className="stat-foot"><div className="progress-track"><div className="progress-fill" style={{width: `${progress}%`}}/></div><span>{progress}%</span></div></article>
              <article className="stat-card"><div className="stat-head"><span>Habit rhythm</span><span className="stat-icon amber"><Flame size={16}/></span></div><div className="stat-value">3<small> / 5</small></div><div className="stat-note"><span className="trend-up"><ArrowUpRight size={13}/> 2 days</span> current streak</div></article>
              <article className="stat-card"><div className="stat-head"><span>Monthly spending</span><span className="stat-icon blue"><Wallet size={16}/></span></div><div className="stat-value"><small className="currency">MVR</small> 2,840</div><div className="stat-note">Of MVR 5,000 monthly budget</div></article>
              <article className="stat-card"><div className="stat-head"><span>Goal momentum</span><span className="stat-icon violet"><Target size={16}/></span></div><div className="stat-value">68<small>%</small></div><div className="stat-note"><span className="trend-up"><ArrowUpRight size={13}/> 8%</span> this month</div></article>
            </section>

            <section className="dashboard-grid">
              <article className="panel activity-panel">
                <div className="panel-heading"><div><div className="section-kicker">YOUR WEEK, IN VIEW</div><h2>Activity rhythm</h2></div><span className="activity-period">LAST 7 DAYS</span></div>
                <div className="activity-summary"><strong>Steady progress</strong><span><b>+12%</b> from last week</span></div>
                <div className="activity-chart">
                  <div className="chart-y-labels"><span>12</span><span>8</span><span>4</span><span>0</span></div>
                  <svg viewBox="0 0 520 132" preserveAspectRatio="none" role="img" aria-label="Illustrative weekly activity trend">
                    <defs><linearGradient id="activityFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#a9c995" stopOpacity=".25"/><stop offset="100%" stopColor="#a9c995" stopOpacity="0"/></linearGradient></defs>
                    <path className="chart-area" d="M0 101 C25 95 40 80 74 84 S120 102 148 72 S194 62 222 75 S266 40 296 48 S340 66 370 39 S420 45 444 25 S492 34 520 10 L520 132 L0 132 Z"/>
                    <path className="chart-line" d="M0 101 C25 95 40 80 74 84 S120 102 148 72 S194 62 222 75 S266 40 296 48 S340 66 370 39 S420 45 444 25 S492 34 520 10"/>
                    <circle className="chart-point" cx="444" cy="25" r="4"/>
                  </svg>
                </div>
                <div className="chart-days"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div>
                <p className="chart-footnote">A gentle pattern, not a perfect streak. Sample activity preview.</p>
              </article>
              <article className="panel tasks-panel">
                <div className="panel-heading"><div><div className="section-kicker">STAY ON TRACK</div><h2>Today's priorities</h2></div><button className="text-link" onClick={() => setActive("Tasks")}>View all <ArrowUpRight size={14}/></button></div>
                <div className="task-list">{tasks.slice(0, showAll ? undefined : 4).map(task => <div className={`task-row ${task.done ? "is-done" : ""}`} key={task.id}><button className={`task-check ${task.done ? "checked" : ""}`} onClick={() => toggleTask(task.id)} aria-label={task.done ? "Mark incomplete" : "Complete task"}>{task.done && <Check size={13}/>}</button><div className="task-main"><strong>{task.title}</strong><span>{task.tag}</span></div><div className="task-time">{task.time}</div>{task.priority && <span className="priority-dot" title="Priority"/>}<button className="task-more" onClick={() => setNotice("Task options will be available soon.")}><MoreHorizontal size={17}/></button></div>)}</div>
                <button className="add-task" onClick={() => { setQuickType("Task"); setQuickOpen(true); }}><Plus size={16}/> Add a task</button>
              </article>

              <article className="panel routine-panel">
                <div className="panel-heading"><div><div className="section-kicker">SMALL STEPS, OFTEN</div><h2>Your routines</h2></div><button className="more-button" onClick={() => setActive("Routines")}><MoreHorizontal size={18}/></button></div>
                <div className="routine-summary"><div className="ring-wrap"><svg viewBox="0 0 100 100"><circle className="ring-bg" cx="50" cy="50" r="42"/><circle className="ring-progress" cx="50" cy="50" r="42" strokeDasharray="264" strokeDashoffset="105"/></svg><div className="ring-label"><strong>3</strong><span>of 5</span></div></div><div><strong className="routine-title">You're showing up.</strong><p>Three small promises<br/>kept today.</p></div></div>
                <div className="routine-items"><div><span className="routine-check done"><Check size={12}/></span><span>Morning pages</span><small>07:30</small></div><div><span className="routine-check done"><Check size={12}/></span><span>Move your body</span><small>08:00</small></div><div><span className="routine-check done"><Check size={12}/></span><span>Plan the day</span><small>09:00</small></div><div><span className="routine-check"/><span>Read something</span><small>20:30</small></div></div>
              </article>

              <article className="panel money-panel">
                <div className="panel-heading"><div><div className="section-kicker">AWARENESS OVER RESTRICTION</div><h2>Money snapshot</h2></div><button className="text-link" onClick={() => setActive("Money")}>Details <ArrowUpRight size={14}/></button></div>
                <div className="money-total"><span>Spent this month</span><strong>MVR 2,840<span>.00</span></strong></div><div className="budget-track"><div style={{width:"56.8%"}}/></div><div className="budget-labels"><span>MVR 0</span><span>MVR 5,000 budget</span></div>
                <div className="money-breakdown"><div><i className="dot-food"/>Food & dining<strong>MVR 1,120</strong></div><div><i className="dot-living"/>Living<strong>MVR 980</strong></div><div><i className="dot-other"/>Other<strong>MVR 740</strong></div></div>
              </article>

              <article className="panel goal-panel">
                <div className="panel-heading"><div><div className="section-kicker">KEEP THE BIG PICTURE</div><h2>In motion</h2></div><button className="text-link" onClick={() => setActive("Goals")}>All goals <ArrowUpRight size={14}/></button></div>
                <div className="goal-card"><div className="goal-symbol"><Lightbulb size={17}/></div><div className="goal-info"><strong>Build something meaningful</strong><span>Personal project <b>·</b> Due in 24 days</span></div><strong className="goal-percent">68%</strong></div><div className="goal-progress"><div/></div><div className="goal-foot"><span>4 of 6 milestones complete</span><span>Next: Share a first version</span></div>
              </article>
              <article className="panel insight-panel">
                <div className="panel-heading"><div><div className="section-kicker">A LITTLE AHEAD</div><h2>Coming into view</h2></div><span className="insight-mark">✳</span></div>
                <div className="insight-item"><span className="insight-icon"><CalendarDays size={15}/></span><div><strong>Tomorrow, gently</strong><p>Pick one priority before the day gets busy.</p></div></div>
                <div className="insight-item"><span className="insight-icon"><Wallet size={15}/></span><div><strong>Money check-in</strong><p>You're just over halfway through your sample budget.</p></div></div>
                <div className="insight-item"><span className="insight-icon"><BookOpen size={15}/></span><div><strong>Keep what matters</strong><p>Save a useful thought to your Vault while it's fresh.</p></div></div>
              </article>
            </section>

            <section className="bottom-row"><div className="quote-mark">“</div><div><p>You don't have to do everything today. Just the next right thing.</p><span>A GENTLER WAY TO GET THINGS DONE</span></div><div className="bottom-spark">✳</div></section>
          </> : <section className="section-placeholder"><div className="placeholder-icon"><LayoutGrid size={24}/></div><div className="eyebrow">YOUR WORKSPACE</div><h1>{active}<em>.</em></h1><p>This space is part of the DAYMARK foundation. The next build will bring this module to life with connected data and real workflows.</p><button className="primary-button" onClick={() => { setQuickType(active === "Money" ? "Expense" : active === "Vault" ? "Note" : "Task"); setQuickOpen(true); }}><Plus size={16}/> Quick capture</button><button className="back-link" onClick={() => setActive("Today")}><ChevronLeft size={15}/> Back to Today</button></section>}
        </div>
      </main>

      <button className="floating-capture" onClick={() => { setQuickType("Task"); setQuickOpen(true); }}><Plus size={19}/><span>Quick capture</span><kbd>Q</kbd></button>

      {quickOpen && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setQuickOpen(false); }}><div className="capture-modal"><div className="modal-top"><div><div className="section-kicker">GET IT OUT OF YOUR HEAD</div><h2>Quick capture</h2></div><button className="icon-button" onClick={() => setQuickOpen(false)}><X size={18}/></button></div><div className="capture-types">{["Task","Note","Expense","Idea"].map(type => <button key={type} className={quickType === type ? "active" : ""} onClick={() => setQuickType(type)}>{type}</button>)}</div><textarea autoFocus placeholder={quickType === "Task" ? "What needs doing?" : quickType === "Expense" ? "What did you spend on?" : "Capture a thought..."} value={quickText} onChange={e => setQuickText(e.target.value)} onKeyDown={e => { if ((e.metaKey || e.ctrlKey) && e.key === "Enter") addQuick(); }}/><div className="modal-bottom"><span><Command size={12}/> + Enter to save</span><button className="primary-button" onClick={addQuick} disabled={!quickText.trim()}>Save capture <ArrowUpRight size={15}/></button></div></div></div>}
      {notice && <div className="toast"><Check size={15}/>{notice}<button onClick={() => setNotice("")}><X size={14}/></button></div>}
    </div>
  );
}
export default App;
