import React, { useState, useContext } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import { PreferencesContext } from './context/PreferencesContext';
import useWindowSize from './hooks/useWindowSize';
import ReminderNotification from './components/ReminderNotification';

export default function App() {
  const { preferences, toggleTheme, toggleUnits } = useContext(PreferencesContext);

  const [steps, setSteps] = useLocalStorage('steps', 0);
  const [calories, setCalories] = useLocalStorage('calories', 0);
  const [workouts, setWorkouts] = useLocalStorage('workouts', []);

  const windowSize = useWindowSize();
  const isMobile = windowSize.width < 768;

  const addWorkout = () => {
    const workout = prompt('Enter workout type and duration (e.g. Running 30 mins):');
    if (workout) {
      setWorkouts([...workouts, workout]);
    }
  };

  return (
    <div
      style={{
        backgroundColor: preferences.theme === 'dark' ? '#222' : '#eee',
        color: preferences.theme === 'dark' ? '#eee' : '#222',
        minHeight: '100vh',
        padding: '20px',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <ReminderNotification />
      <h1>Fitness Tracker App</h1>
      <button onClick={toggleTheme} style={{ marginRight: '10px' }}>
        Switch to {preferences.theme === 'light' ? 'Dark' : 'Light'} Theme
      </button>
      <button onClick={toggleUnits}>
        Switch to {preferences.units === 'metric' ? 'Imperial' : 'Metric'} Units
      </button>

      <div style={{ marginTop: '20px' }}>
        <h2>{isMobile ? 'Mobile View' : 'Desktop View'}</h2>

        <div style={{ marginBottom: '10px' }}>
          <label>
            Steps:
            <input
              type="number"
              value={steps}
              onChange={(e) => setSteps(Number(e.target.value))}
              style={{ marginLeft: '10px' }}
            />
          </label>
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>
            Calories Burned:
            <input
              type="number"
              value={calories}
              onChange={(e) => setCalories(Number(e.target.value))}
              style={{ marginLeft: '10px' }}
            />
          </label>
        </div>

        <div>
          <h3>Workouts</h3>
          <button onClick={addWorkout}>Add Workout</button>
          <ul>
            {workouts.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>
        </div>
      </div>

      <div style={{ marginTop: '20px', fontSize: 'small', color: '#999' }}>
        Units in: {preferences.units === 'metric' ? 'kg / km' : 'lb / miles'}
      </div>
    </div>
  );
}
