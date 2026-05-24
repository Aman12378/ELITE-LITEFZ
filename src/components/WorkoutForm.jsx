import { useState } from "react";

function WorkoutForm({ onAddWorkout }) {
  const [formData, setFormData] = useState({ name: "", sets: "", reps: "", weight: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) return; // Don't add empty workouts
    
    // Send data up to the parent (App.jsx)
    onAddWorkout({ ...formData, id: Date.now() });
    
    // Clear the form
    setFormData({ name: "", sets: "", reps: "", weight: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800 p-6 rounded-2xl border border-slate-700 w-full max-w-lg mb-12 shadow-2xl">
      <div className="grid grid-cols-2 gap-4">
        <input 
          className="col-span-2 bg-slate-900 border border-slate-700 p-3 rounded-lg focus:outline-none focus:border-blue-500 text-white"
          placeholder="Exercise Name (e.g. Deadlift)"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
        />
        <input 
          type="number" 
          className="bg-slate-900 border border-slate-700 p-3 rounded-lg focus:outline-none focus:border-blue-500 text-white"
          placeholder="Sets"
          value={formData.sets}
          onChange={(e) => setFormData({...formData, sets: e.target.value})}
        />
        <input 
          type="number"
          className="bg-slate-900 border border-slate-700 p-3 rounded-lg focus:outline-none focus:border-blue-500 text-white"
          placeholder="Reps"
          value={formData.reps}
          onChange={(e) => setFormData({...formData, reps: e.target.value})}
        />
        <input 
          type="number"
          className="bg-slate-900 border border-slate-700 p-3 rounded-lg focus:outline-none focus:border-blue-500 text-white"
          placeholder="Weight (kg)"
          value={formData.weight}
          onChange={(e) => setFormData({...formData, weight: e.target.value})}
        />
      </div>
      <button type="submit" className="w-full mt-4 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-bold uppercase transition-all">
        Log Workout
      </button>
    </form>
  );
}

export default WorkoutForm;