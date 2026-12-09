import { useEffect, useState } from 'react';
import { passwordHash, useStoredState } from './storage';
import TrainingPanel from './TrainingPanel';

const plans = [
  { id: 'starter', name: 'Starter', price: '999', features: ['Gym floor access', 'Strength and cardio equipment', 'Equipment orientation'] },
  { id: 'performance', name: 'Performance', price: '1,499', features: ['Everything in Starter', 'Group training sessions', 'Monthly progress check-in'] },
  { id: 'elite', name: 'Elite', price: '2,499', features: ['Everything in Performance', 'Personal coaching sessions', 'Individual workout plan'] },
];

const admin = { name: 'Studio Admin', email: 'admin@dreamfitness.demo', role: 'admin' };
const bookingStatuses = ['Pending', 'Confirmed', 'Cancelled'];
const enquiryStatuses = ['New', 'Resolved'];
const pages = ['home', 'plans', 'contact', 'workouts', 'nutrition', 'classes', 'store', 'about', 'login', 'register', 'account', 'profile', 'admin'];

function currentPage() {
  const page = window.location.hash.slice(1);
  if (page === 'protein') return 'store';
  return pages.includes(page) ? page : 'home';
}

function Field({ label, name, type = 'text', ...props }) {
  return <label>{label}<input name={name} type={type} required {...props} /></label>;
}

function App() {
  const [page, setPage] = useState(currentPage);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, saveTheme] = useStoredState('theme', 'dark');
  const [users, saveUsers] = useStoredState('users', []);
  const [session, saveSession] = useStoredState('session', null);
  const [bookings, saveBookings] = useStoredState('bookings', []);
  const [enquiries, saveEnquiries] = useStoredState('enquiries', []);
  const [notice, setNotice] = useState('');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [busy, setBusy] = useState(false);
  const user = session === admin.email ? admin : users.find(member => member.email === session);
  const isAdmin = user?.role === 'admin';
  const memberBookings = user && !isAdmin ? bookings.filter(item => item.email === user.email) : [];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function changeTheme(event) {
    const nextTheme = event.target.value;
    try {
      saveTheme(nextTheme);
    } catch {
      setNotice('Could not save your theme preference. Check your browser storage.');
    }
  }

  useEffect(() => {
    const syncPage = () => {
      setPage(currentPage());
      setMenuOpen(false);
      setNotice('');
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', syncPage);
    return () => window.removeEventListener('hashchange', syncPage);
  }, []);

  function go(next) {
    window.location.hash = next;
  }

  async function handleAuth(event) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    const email = data.get('email').trim().toLowerCase();
    const password = data.get('password');
    setNotice('');
    setBusy(true);

    try {
      const existing = users.find(member => member.email === email);
      if (page === 'register') {
        const name = data.get('name').trim();
        if (!name) return setNotice('Enter your name.');
        if (existing || email === admin.email) return setNotice('This email is already registered.');
        const salt = crypto.randomUUID();
        const hash = await passwordHash(password, salt);
        saveUsers([...users, {
          name, email, salt, hash,
          fitnessLevel: data.get('fitnessLevel'),
          fitnessGoal: data.get('fitnessGoal')?.trim(),
        }]);
        saveSession(email);
        go(selectedPlan ? 'plans' : 'account');
      } else if (email === admin.email && password === 'DreamAdmin123!') {
        saveSession(email);
        go('admin');
      } else if (existing && await passwordHash(password, existing.salt) === existing.hash) {
        saveSession(email);
        go(selectedPlan ? 'plans' : 'account');
      } else {
        setNotice('Email or password is incorrect.');
      }
    } catch {
      setNotice('Could not access this account. Use localhost or HTTPS and allow browser storage.');
    } finally {
      setBusy(false);
    }
  }

  function choosePlan(plan) {
    setNotice('');
    setSelectedPlan(plan);
    if (!user) go('login');
  }

  function bookPlan() {
    if (!selectedPlan || !user || isAdmin) return;
    const duplicate = bookings.some(item => item.email === user.email && item.plan === selectedPlan.name && item.status !== 'Cancelled');
    if (duplicate) return setNotice('You already have an active request for this plan.');
    try {
      saveBookings([...bookings, { id: crypto.randomUUID(), email: user.email, plan: selectedPlan.name, status: 'Pending', date: new Date().toISOString() }]);
      setSelectedPlan(null);
      setNotice('Booking request sent. Track its status in your dashboard.');
    } catch {
      setNotice('Could not save your booking. Check your browser storage and try again.');
    }
  }

  function sendEnquiry(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = data.get('name').trim();
    const message = data.get('message').trim();
    if (!name || !message) return setNotice('Enter your name and a message.');
    try {
      saveEnquiries([...enquiries, { id: crypto.randomUUID(), name, email: data.get('email').trim(), message, status: 'New' }]);
      form.reset();
      setNotice('Enquiry submitted.');
    } catch {
      setNotice('Could not save your enquiry. Check your browser storage and try again.');
    }
  }

  function updateStatus(items, saveItems, id, status) {
    try {
      saveItems(items.map(item => item.id === id ? { ...item, status } : item));
    } catch {
      setNotice('Could not save the status change.');
    }
  }

  function logout() {
    try {
      saveSession(null);
      setSelectedPlan(null);
      go('home');
    } catch {
      setNotice('Could not sign out. Check your browser storage.');
    }
  }

  return (
    <>
      <header className="header">
        <a className="brand" href="#home"><span className="brand-mark" aria-hidden="true">DF</span><span>DREAM FITNESS<small>STUDIO</small></span></a>
        <div className="header-actions">
          <button className="button secondary compact menu-toggle" type="button"
            aria-expanded={menuOpen} aria-controls="studio-navigation"
            onClick={() => setMenuOpen(open => !open)}>Menu</button>
          {user
            ? <button className="button secondary compact" onClick={logout}>Sign out</button>
            : <a className="button compact" href="#login">Sign in</a>}
        </div>
      </header>

      <div className="app-layout">
        <aside className={menuOpen ? "sidebar is-open" : "sidebar"} id="studio-navigation">
          <nav aria-label="Primary navigation">
            {[
              { title: 'Studio', links: [
                ['home', 'Home', '⌂'],
                [isAdmin ? 'admin' : 'account', 'Dashboard', '▦'],
                ['plans', 'Membership', '▤'],
                ['workouts', 'Workouts', '↔'],
                ['nutrition', 'Nutrition', '◒'],
                ['classes', 'Classes & PT', '□'],
                ['store', 'Store', '▣'],
              ] },
              { title: 'Account & support', links: [
                ['profile', 'Profile', '◉'],
                ['about', 'About', 'ⓘ'],
                ['contact', 'Contact', '✉'],
              ] },
            ].map(({ title, links }) => (
              <div className="sidebar-group" key={title}>
                <p className="sidebar-label">{title}</p>
                <ul>
                  {links.map(([route, label, icon]) => (
                    <li key={route}>
                      <a href={'#' + route} onClick={() => setMenuOpen(false)} aria-current={page === route ? 'page' : undefined}>
                        <span className="sidebar-icon" aria-hidden="true">{icon}</span>
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {user && <a className="sidebar-profile" href="#profile" onClick={() => setMenuOpen(false)}>
              <span className="sidebar-avatar" aria-hidden="true">{user.name.trim().slice(0, 1).toUpperCase()}</span>
              <span className="sidebar-identity">
                <strong>{user.name}</strong>
                <small>{isAdmin ? 'Studio admin' : 'Member'}</small>
              </span>
            </a>}
          </nav>
        </aside>

        <main>
          {page === 'home' && <>
            <section className="hero" aria-labelledby="home-heading">
              <div className="hero-inner">
                <p className="eyebrow">Strength · Conditioning · Coaching</p>
                <h1 id="home-heading">Build your<br /><em>strongest self.</em></h1>
                <p className="hero-copy">Train on your terms with dedicated strength equipment, group sessions, and personal coaching.</p>
                <div className="actions"><a className="button" href="#plans">Explore memberships <span aria-hidden="true">↗</span></a><a className="button secondary" href="#contact">Contact the studio</a></div>
              </div>
            </section>
            <section className="section training-section" aria-labelledby="training">
              <h2 id="training">Find your training style</h2>
              <div className="grid">
                <article className="card"><h3>Strength training</h3><p>Build a routine around free weights and resistance equipment.</p></article>
                <article className="card"><h3>Group sessions</h3><p>Train alongside other members in coached conditioning sessions.</p></article>
                <article className="card"><h3>Personal coaching</h3><p>Work with a coach on a plan that fits your goals and schedule.</p></article>
              </div>
            </section>
            <section className="section home-memberships" aria-labelledby="home-memberships">
              <div className="section-heading">
                <h2 id="home-memberships">Find your membership</h2>
                <a href="#plans" className="button secondary">Compare plans</a>
              </div>
              <div className="grid">
                {plans.map(plan => <article className="card" key={plan.id}>
                  <h3>{plan.name}</h3>
                  <p className="price">₹{plan.price}<small> / month</small></p>
                  <p>{plan.features[0]}</p>
                </article>)}
              </div>
            </section>
          </>}

          {notice && <p className="notice" role="status">{notice}</p>}

          {page === 'plans' && <section className="section">
            <h1>Membership</h1>
            <p>Choose a monthly plan and send a booking request to the studio.</p>
            {selectedPlan && user && !isAdmin && <div className="card confirmation">
              <h2>Confirm {selectedPlan.name}</h2>
              <p>₹{selectedPlan.price} per month. Your request will be pending until the studio confirms it.</p>
              <div className="actions"><button className="button" onClick={bookPlan}>Send booking request</button><button className="button secondary" onClick={() => { setSelectedPlan(null); setNotice(''); }}>Cancel</button></div>
            </div>}
            <div className="grid">
              {plans.map(plan => <article className={'card plan ' + (plan.id === 'performance' ? 'featured' : '')} key={plan.id}>
                <h2>{plan.name}</h2>
                <p className="price">₹{plan.price}<small> / month</small></p>
                <ul>{plan.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
                {!isAdmin && <button className="button" onClick={() => choosePlan(plan)}>Choose {plan.name}</button>}
              </article>)}
            </div>
          </section>}

          {(page === 'login' || page === 'register') && <section className="section auth-layout" aria-labelledby="auth-heading">
            <div className="auth-visual">
              <div>
                <p className="eyebrow">Dream Fitness Studio</p>
                <p className="auth-title">{page === 'login' ? 'Keep showing up.' : 'Make training your own.'}</p>
                <p>Strength training, group sessions, and personal coaching.</p>
              </div>
            </div>
            <form className="card form" onSubmit={handleAuth} key={page}>
              <h1 id="auth-heading">{page === 'login' ? 'Sign in' : 'Create account'}</h1>
              {selectedPlan && <p>Sign in or register to book {selectedPlan.name}.</p>}
              {page === 'register' && <>
                <Field label="Name" name="name" autoComplete="name" maxLength={80} />
                <label>Fitness level (optional)<select name="fitnessLevel" defaultValue="">
                  <option value="">Select fitness level</option>
                  <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
                </select></label>
                <label>Fitness goal (optional)<input name="fitnessGoal" maxLength={100} /></label>
              </>}
              <Field label="Email" name="email" type="email" autoComplete="email" />
              <Field label="Password" name="password" type="password" autoComplete={page === 'register' ? 'new-password' : 'current-password'} minLength={page === 'register' ? 8 : undefined} />
              {page === 'register' && <small>Use at least 8 characters.</small>}
              <button className="button" disabled={busy}>{busy ? 'Please wait…' : page === 'login' ? 'Sign in' : 'Create account'}</button>
              {page === 'login' ? <p>New here? <a href="#register">Create an account</a></p> : <p>Have an account? <a href="#login">Sign in</a></p>}
            </form>
          </section>}

          {page === 'workouts' && <section className="section">
            <h1>Workouts</h1>
            <p>Explore three ways to train at the studio.</p>
            {user && !isAdmin && <TrainingPanel key={user.email} member={user.email} mode="workouts" />}
            <div className="grid">
              <article className="card">
                <h2>Full-body strength</h2>
                <p>Try a squat, a push, and a row in one session. Start with equipment and resistance you can control.</p>
              </article>
              <article className="card">
                <h2>Cardio conditioning</h2>
                <p>Choose a treadmill, bike, or rower. Start at a comfortable pace and build gradually.</p>
              </article>
              <article className="card">
                <h2>Mobility and recovery</h2>
                <p>Use easy movement and gentle stretches for your shoulders, hips, and ankles.</p>
              </article>
            </div>
          </section>}

          {page === 'nutrition' && <section className="section">
            <h1>Nutrition</h1>
            {user && !isAdmin
              ? <TrainingPanel key={user.email} member={user.email} mode="nutrition" />
              : <p><a href="#login">Sign in</a> to track your water intake.</p>}
            <article className="card">
              <h2>Protein-rich foods</h2>
              <p>Explore plant-based, dairy, egg, fish, and meat options.</p>
              <a className="button secondary" href="#store">Visit the store</a>
            </article>
          </section>}

          {page === 'classes' && <section className="section">
            <h1>Classes &amp; Personal Training</h1>
            <div className="grid">
              <article className="card"><h2>Strength &amp; conditioning</h2><p>Group sessions that combine strength exercises with conditioning.</p></article>
              <article className="card"><h2>Mobility &amp; core</h2><p>Coached sessions focused on controlled movement and stability.</p></article>
              <article className="card"><h2>Personal training</h2><p>Work with a coach on a plan that fits your goals and schedule.</p></article>
            </div>
            <p><a href="#contact">Contact the studio for availability</a></p>
          </section>}

          {page === 'store' && <section className="section">
            <h1>Store</h1>
            <p>Find protein-rich foods you can work into your regular meals.</p>
            <div className="grid">
              <article className="card">
                <h2>Plant-based options</h2>
                <p>Dal, chickpeas, beans, soy chunks, and tofu.</p>
              </article>
              <article className="card">
                <h2>Dairy and eggs</h2>
                <p>Curd, milk, paneer, and eggs.</p>
              </article>
              <article className="card">
                <h2>Fish and meat</h2>
                <p>Fish, chicken, and lean cuts of meat.</p>
              </article>
            </div>
          </section>}

          {page === 'about' && <section className="section">
            <h1>About the studio</h1>
            <p>Dream Fitness Studio offers strength training, coached group sessions, and personal coaching.</p>
            <div className="actions">
              <a className="button" href="#plans">Explore memberships</a>
              <a className="button secondary" href="#contact">Contact the studio</a>
            </div>
          </section>}

          {page === 'contact' && <section className="section narrow">
            <form className="card form" onSubmit={sendEnquiry}>
              <h1>Contact the studio</h1>
              <Field label="Name" name="name" defaultValue={user?.name} maxLength={80} />
              <Field label="Email" name="email" type="email" defaultValue={user?.email} />
              <label>Message<textarea name="message" required rows={5} maxLength={1500} /></label>
              <button className="button">Send enquiry</button>
            </form>
          </section>}

          {page === 'profile' && <section className="section profile-page">
            <h1>Profile</h1>
            <article className="card form">
              <h2>Account details</h2>
              {user ? <dl className="profile-details">
                <dt>Name</dt>
                <dd>{user.name}</dd>
                <dt>Email</dt>
                <dd>{user.email}</dd>
                {user.fitnessLevel && <><dt>Fitness level</dt><dd>{user.fitnessLevel}</dd></>}
                {user.fitnessGoal && <><dt>Fitness goal</dt><dd>{user.fitnessGoal}</dd></>}
              </dl> : <>
                <p>Sign in to view your account details.</p>
                <div className="actions"><a className="button" href="#login">Sign in</a></div>
              </>}
            </article>
            <article className="card form profile-appearance">
              <h2>Appearance</h2>
              <label className="theme-control">
                Theme
                <select value={theme} onChange={changeTheme}>
                  <option value="dark">Dark</option>
                  <option value="light">Light</option>
                  <option value="system">System</option>
                </select>
              </label>
            </article>
            {!isAdmin && <article className="card profile-membership" aria-labelledby="profile-membership-title">
              <h2 id="profile-membership-title"><span aria-hidden="true">▤</span> Membership Details &amp; Billing</h2>
              {user ? <>
                <p className="profile-member-line">Member: <strong>{user.name}</strong> <span aria-hidden="true">·</span> Studio: <strong>Dream Fitness Studio</strong></p>
                {memberBookings.length ? <ul className="profile-bookings">
                  {memberBookings.map(({ id, plan, status, date }) => <li key={id}>
                    <strong>{plan}</strong><span>{status}</span>
                    <time dateTime={date}>{new Date(date).toLocaleDateString('en-IN')}</time>
                  </li>)}
                </ul> : <p>No membership bookings yet.</p>}
                <div className="actions">
                  <a className="button" href="#contact">Request an invoice</a>
                  <a className="button secondary" href="#plans">Compare plans</a>
                </div>
              </> : <>
                <p>Sign in to see your membership plan and booking status.</p>
                <div className="actions">
                  <a className="button" href="#login">Sign in to view membership</a>
                  <a className="button secondary" href="#plans">Compare plans</a>
                </div>
              </>}
            </article>}
          </section>}

          {page === 'account' && <section className="section">
            <h1>{user && !isAdmin ? 'Member dashboard' : 'Studio dashboard'}</h1>
            {user && !isAdmin ? <>
              <div className="dashboard-heading">
                <div>
                  <p>Welcome, {user.name}.</p>
                  <p className="member-email">{user.email}</p>
                </div>
                <div className="actions">
                  <a className="button" href="#plans">View plans</a>
                  <a className="button secondary" href="#contact">Contact the studio</a>
                </div>
              </div>
              <TrainingPanel key={user.email} member={user.email} mode="overview" />
              <dl className="grid dashboard-stats" aria-label="Booking summary">
                {bookingStatuses.map(status => <div className="card stat" key={status}>
                  <dt>{status}</dt>
                  <dd>{memberBookings.filter(item => item.status === status).length}</dd>
                </div>)}
              </dl>
              <h2>My membership bookings</h2>
              <BookingList bookings={memberBookings} />
            </> : isAdmin ? <a className="button" href="#admin">Open admin dashboard</a> :
              <div className="guest-dashboard">
                <div className="card guest-welcome">
                  <h2>Welcome to Dream Fitness Studio</h2>
                  <p>Explore the studio and its training options. Sign in to view your membership bookings.</p>
                  <div className="actions">
                    <a className="button" href="#login">Sign in</a>
                    <a className="button secondary" href="#register">Create account</a>
                  </div>
                </div>
                <div className="grid guest-links">
                  <article className="card">
                    <h2>About</h2>
                    <p>Get to know the studio and its training options.</p>
                    <a href="#about">About the studio</a>
                  </article>
                  <article className="card">
                    <h2>Contact</h2>
                    <p>Send the studio a question about training or membership.</p>
                    <a href="#contact">Contact the studio</a>
                  </article>
                  <article className="card">
                    <h2>Membership</h2>
                    <p>Compare monthly plans and see what each one includes.</p>
                    <a href="#plans">View membership plans</a>
                  </article>
                </div>
              </div>}
          </section>}

          {page === 'admin' && <section className="section">
            <h1>Admin dashboard</h1>
            {isAdmin ? <>
              <div className="grid">
                <div className="card stat"><strong>{users.length}</strong> Registered members</div>
                <div className="card stat"><strong>{bookings.filter(item => item.status === 'Pending').length}</strong> Pending bookings</div>
                <div className="card stat"><strong>{enquiries.filter(item => item.status === 'New').length}</strong> New enquiries</div>
              </div>
              <h2>Members</h2>
              {users.length ? <ul className="records">{users.map(member => <li className="card" key={member.email}><strong>{member.name}</strong><span>{member.email}</span></li>)}</ul> : <p>No registered members yet.</p>}
              <h2>Membership bookings</h2>
              <BookingList bookings={bookings} onStatusChange={(id, status) => updateStatus(bookings, saveBookings, id, status)} />
              <h2>Enquiries</h2>
              {enquiries.length ? <ul className="records">{enquiries.map(item => <li className="card" key={item.id}>
                <strong>{item.name}</strong><span>{item.email}</span><p>{item.message}</p>
                <StatusSelect label="Enquiry status" value={item.status} options={enquiryStatuses} onChange={status => updateStatus(enquiries, saveEnquiries, item.id, status)} />
              </li>)}</ul> : <p>No enquiries yet.</p>}
            </> : <><p>Sign in with the demo admin account to view this dashboard.</p><a className="button" href="#login">Sign in</a></>}
          </section>}
        </main>
      </div>
      <footer><strong>Dream Fitness Studio</strong><span>Fitness studio demo</span></footer>
    </>
  );
}

function StatusSelect({ label, value, options, onChange }) {
  return <label>{label}<select value={value} onChange={event => onChange(event.target.value)}>
    {options.map(option => <option key={option}>{option}</option>)}
  </select></label>;
}

function BookingList({ bookings, onStatusChange }) {
  if (!bookings.length) return <p>No booking requests yet.</p>;
  return <ul className="records">{bookings.map(item => <li className="card" key={item.id}>
    <strong>{item.plan}</strong>
    <time dateTime={item.date}>{new Date(item.date).toLocaleDateString('en-IN')}</time>
    {onStatusChange ? <>
      <span>{item.email}</span>
      <StatusSelect label="Booking status" value={item.status} options={bookingStatuses} onChange={status => onStatusChange(item.id, status)} />
    </> : <span>{item.status}</span>}
  </li>)}</ul>;
}

export default App;
