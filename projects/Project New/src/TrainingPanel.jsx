import { useState } from 'react';
import { useStoredState } from './storage';

const exercises = ['Warm-up', 'Squat', 'Chest press', 'Seated row', 'Cool-down'];

export default function TrainingPanel({ member, mode }) {
  const date = new Date();
  const day = [date.getFullYear(), date.getMonth() + 1, date.getDate()].join('-');
  const [entry, saveEntry] = useStoredState('training:' + member, {});
  const [error, setError] = useState('');
  const today = entry.day === day ? entry : { day, done: [], water: 0, checkedIn: false };

  function update(changes) {
    try {
      saveEntry({ ...today, ...changes });
      setError('');
    } catch {
      setError('Could not save your training log. Check your browser storage.');
    }
  }

  return <div className="training-panel">
    {error && <p role="status">{error}</p>}
    {mode === 'overview' && <section className="card training-checkin">
      <h2>Today at the studio</h2>
      <button className="button" type="button" disabled={today.checkedIn} onClick={() => update({ checkedIn: true })}>
        {today.checkedIn ? 'Checked in today' : 'Gym check-in'}
      </button>
      <div className="actions">
        <a href="#workouts">{today.done.length} of {exercises.length} exercises complete</a>
        <a href="#nutrition">{today.water / 1000} L logged today</a>
      </div>
    </section>}
    {mode === 'workouts' && <section className="card">
      <h2>Today's workout</h2>
      <p>{today.done.length} of {exercises.length} complete</p>
      <progress aria-label="Workout progress" value={today.done.length} max={exercises.length} />
      <ul className="exercise-list">
        {exercises.map(exercise => <li key={exercise}>
          <label><input type="checkbox" checked={today.done.includes(exercise)} onChange={event => update({
            done: event.target.checked ? [...today.done, exercise] : today.done.filter(item => item !== exercise),
          })} />{exercise}</label>
        </li>)}
      </ul>
    </section>}
    {mode === 'nutrition' && <section className="card">
      <h2>Water tracker</h2>
      <p><strong>{today.water / 1000} L</strong> logged today</p>
      <div className="actions">
        {[250, 500, 750].map(amount => <button type="button" className="button secondary" key={amount} onClick={() => update({ water: today.water + amount })}>Add {amount} ml</button>)}
        <button type="button" className="button secondary" onClick={() => update({ water: 0 })} disabled={!today.water}>Reset</button>
      </div>
    </section>}
  </div>;
}