'use client'

import { useState, useEffect } from 'react'

interface Workout {
  id: string
  type: string
  duration: number
  calories: number
  distance: number
  date: string
}

export default function Home() {
  const [workouts, setWorkouts] = useState<Workout[]>([])
  const [formData, setFormData] = useState({
    type: 'Running',
    duration: '',
    calories: '',
    distance: ''
  })

  useEffect(() => {
    const saved = localStorage.getItem('workouts')
    if (saved) {
      setWorkouts(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('workouts', JSON.stringify(workouts))
  }, [workouts])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newWorkout: Workout = {
      id: Date.now().toString(),
      type: formData.type,
      duration: Number(formData.duration),
      calories: Number(formData.calories),
      distance: Number(formData.distance),
      date: new Date().toISOString()
    }

    setWorkouts([newWorkout, ...workouts])
    setFormData({
      type: 'Running',
      duration: '',
      calories: '',
      distance: ''
    })
  }

  const handleDelete = (id: string) => {
    setWorkouts(workouts.filter(w => w.id !== id))
  }

  const totalWorkouts = workouts.length
  const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0)
  const totalCalories = workouts.reduce((sum, w) => sum + w.calories, 0)
  const totalDistance = workouts.reduce((sum, w) => sum + w.distance, 0)

  return (
    <div className="container">
      <div className="header">
        <h1>💪 Fitness Tracker</h1>
        <p>Track your workouts and achieve your fitness goals</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Workouts</h3>
          <div className="stat-value">{totalWorkouts}</div>
        </div>
        <div className="stat-card">
          <h3>Total Time</h3>
          <div className="stat-value">
            {totalDuration}
            <span className="stat-unit">min</span>
          </div>
        </div>
        <div className="stat-card">
          <h3>Calories Burned</h3>
          <div className="stat-value">
            {totalCalories}
            <span className="stat-unit">kcal</span>
          </div>
        </div>
        <div className="stat-card">
          <h3>Total Distance</h3>
          <div className="stat-value">
            {totalDistance.toFixed(1)}
            <span className="stat-unit">km</span>
          </div>
        </div>
      </div>

      <div className="workout-section">
        <h2>Add New Workout</h2>
        <form className="workout-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Workout Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                required
              >
                <option>Running</option>
                <option>Cycling</option>
                <option>Swimming</option>
                <option>Gym</option>
                <option>Yoga</option>
                <option>Walking</option>
                <option>HIIT</option>
              </select>
            </div>
            <div className="form-group">
              <label>Duration (minutes)</label>
              <input
                type="number"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                placeholder="30"
                required
                min="1"
              />
            </div>
            <div className="form-group">
              <label>Calories Burned</label>
              <input
                type="number"
                value={formData.calories}
                onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                placeholder="250"
                required
                min="0"
              />
            </div>
            <div className="form-group">
              <label>Distance (km)</label>
              <input
                type="number"
                step="0.1"
                value={formData.distance}
                onChange={(e) => setFormData({ ...formData, distance: e.target.value })}
                placeholder="5.0"
                required
                min="0"
              />
            </div>
          </div>
          <button type="submit" className="btn">Add Workout</button>
        </form>
      </div>

      <div className="workout-section">
        <h2>Workout History</h2>
        {workouts.length === 0 ? (
          <div className="empty-state">
            <p>No workouts yet. Start tracking your fitness journey!</p>
          </div>
        ) : (
          <div className="workout-list">
            {workouts.map((workout) => (
              <div key={workout.id} className="workout-item">
                <div className="workout-info">
                  <div className="workout-type">{workout.type}</div>
                  <div className="workout-details">
                    {workout.duration} min • {workout.calories} kcal • {workout.distance} km
                  </div>
                  <div className="workout-date">
                    {new Date(workout.date).toLocaleDateString()} at {new Date(workout.date).toLocaleTimeString()}
                  </div>
                </div>
                <button className="delete-btn" onClick={() => handleDelete(workout.id)}>
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
