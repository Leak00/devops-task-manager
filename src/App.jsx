import { useMemo, useState } from 'react';
const initialTasks = [
  { id: 1, title: 'Review CI workflow', detail: 'Check lint, test and build jobs', done: false },
  { id: 2, title: 'Write project README', detail: 'Document setup and deployment', done: true },
  { id: 3, title: 'Prepare release v1.0.0', detail: 'Verify the production build', done: false },
];
export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [title, setTitle] = useState('');
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState('');
  const visible = useMemo(() => tasks.filter(t => filter === 'all' || (filter === 'done' ? t.done : !t.done)), [tasks, filter]);
  const completed = tasks.filter(t => t.done).length;
  function addTask(e) {
    e.preventDefault(); const clean = title.trim();
    if (!clean) { setError('Please enter a task name.'); return; }
    setTasks(prev => [{ id: Date.now(), title: clean, detail: 'New task', done: false }, ...prev]); setTitle(''); setError('');
  }
  function toggleTask(id) { setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t)); }
  function deleteTask(id) { setTasks(prev => prev.filter(t => t.id !== id)); }
  return <main className="shell">
    <header className="top"><div className="brand"><span className="brand-mark">✓</span><span>Flowboard</span></div><span className="status"><i/> CI-ready workspace</span></header>
    <section className="hero"><p className="eyebrow">YOUR WORKSPACE</p><h1>Make progress.<br/><em>One task at a time.</em></h1><p className="sub">A lightweight task manager built to demonstrate automated software delivery.</p></section>
    <section className="stats"><article><span>Total tasks</span><strong>{tasks.length}</strong></article><article><span>Completed</span><strong>{completed}</strong></article><article><span>In progress</span><strong>{tasks.length - completed}</strong></article></section>
    <section className="panel"><div className="panel-head"><div><p className="eyebrow">TASK LIST</p><h2>Today’s priorities</h2></div><span className="count">{visible.length} shown</span></div>
      <form className="add" onSubmit={addTask}><input aria-label="New task" value={title} onChange={e => setTitle(e.target.value)} placeholder="What needs to get done?"/><button type="submit">＋ Add task</button></form>{error && <p role="alert" className="error">{error}</p>}
      <nav className="filters" aria-label="Task filters">{[['all','All'],['active','In progress'],['done','Completed']].map(([v,label])=><button key={v} className={filter===v?'selected':''} onClick={()=>setFilter(v)} type="button">{label}</button>)}</nav>
      <div className="tasks">{visible.length ? visible.map(t=><article className={`task ${t.done?'finished':''}`} key={t.id}><button className="check" aria-label={`Mark ${t.title} ${t.done?'incomplete':'complete'}`} onClick={()=>toggleTask(t.id)}>{t.done?'✓':''}</button><div className="task-copy"><strong>{t.title}</strong><span>{t.detail}</span></div><button className="delete" aria-label={`Delete ${t.title}`} onClick={()=>deleteTask(t.id)}>Delete</button></article>) : <p className="empty">No tasks in this view. Add a task to get started.</p>}</div>
    </section><footer>FLOWBOARD <span>•</span> Built with React · Tested with Vitest · Delivered with GitHub Actions</footer>
  </main>;
}
