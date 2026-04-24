import React, { useState, useEffect } from 'react';

/* ================= DATOS INICIALES ================= */
const initialData = {
  weight: 104,
  waist: 117,
  energy: 'media',
};

/* ================= ENTRENAMIENTOS COMPLETOS ================= */
const workouts = {
  A: [
    {
      name: 'Prensa de piernas',
      icon: '🦵',
      muscle: 'Piernas',
      reps: '3x10–12',
      weight: '100 kg',
      rest: '90 s',
    },
    {
      name: 'Press pecho máquina',
      icon: '💪',
      muscle: 'Pecho',
      reps: '3x10',
      weight: '40 kg',
      rest: '90 s',
    },
    {
      name: 'Jalón al pecho',
      icon: '🏋️',
      muscle: 'Espalda',
      reps: '3x10',
      weight: '45 kg',
      rest: '90 s',
    },
  ],
  B: [
    {
      name: 'Sentadilla goblet',
      icon: '🏋️‍♂️',
      muscle: 'Piernas',
      reps: '3x10',
      weight: '16 kg',
      rest: '90 s',
    },
    {
      name: 'Remo polea',
      icon: '🚣',
      muscle: 'Espalda',
      reps: '3x10',
      weight: '40 kg',
      rest: '90 s',
    },
    {
      name: 'Press hombro máquina',
      icon: '💥',
      muscle: 'Hombros',
      reps: '2x10',
      weight: '25 kg',
      rest: '75 s',
    },
  ],
  C: [
    {
      name: 'Prensa de piernas',
      icon: '🦵',
      muscle: 'Piernas',
      reps: '3x10',
      weight: '100 kg',
      rest: '90 s',
    },
    {
      name: 'Press inclinado',
      icon: '🏋️',
      muscle: 'Pecho',
      reps: '3x10',
      weight: '14 kg',
      rest: '90 s',
    },
    {
      name: 'Hip thrust',
      icon: '🍑',
      muscle: 'Glúteos',
      reps: '2x10',
      weight: '50 kg',
      rest: '90 s',
    },
  ],
};

export default function App() {
  const [day, setDay] = useState('A');
  const [done, setDone] = useState({});
  const [weight, setWeight] = useState(initialData.weight);
  const [waist, setWaist] = useState(initialData.waist);
  const [energy, setEnergy] = useState(initialData.energy);

  /* ===== CARGAR PROGRESO ===== */
  useEffect(() => {
    const saved = localStorage.getItem('gymCoachData');
    if (saved) {
      const data = JSON.parse(saved);
      setDone(data.done || {});
      setDay(data.day || 'A');
      setWeight(data.weight || initialData.weight);
      setWaist(data.waist || initialData.waist);
      setEnergy(data.energy || initialData.energy);
    }
  }, []);

  /* ===== GUARDAR PROGRESO ===== */
  useEffect(() => {
    localStorage.setItem(
      'gymCoachData',
      JSON.stringify({ done, day, weight, waist, energy })
    );
  }, [done, day, weight, waist, energy]);

  const toggle = (key) => {
    setDone((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div style={container}>
      <h2 style={{ textAlign: 'center' }}>🏋️ Gym Coach PRO</h2>
      <p style={subtitle}>Entrenamiento guiado y progresivo</p>

      {/* DASHBOARD */}
      <div style={card}>
        <h3>📊 Seguimiento semanal</h3>

        <label>Peso (kg)</label>
        <input
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          style={input}
        />

        <label>Cintura (cm)</label>
        <input
          value={waist}
          onChange={(e) => setWaist(e.target.value)}
          style={input}
        />

        <label>Energía</label>
        <select
          value={energy}
          onChange={(e) => setEnergy(e.target.value)}
          style={input}
        >
          <option>baja</option>
          <option>media</option>
          <option>alta</option>
        </select>
      </div>

      {/* SELECTOR DÍA */}
      <div style={daySelector}>
        {['A', 'B', 'C'].map((d) => (
          <button
            key={d}
            onClick={() => setDay(d)}
            style={{
              ...dayBtn,
              background: day === d ? '#2563eb' : '#e5e7eb',
              color: day === d ? 'white' : 'black',
            }}
          >
            Día {d}
          </button>
        ))}
      </div>

      {/* EJERCICIOS */}
      <h3 style={{ marginTop: 16 }}>📋 Entrenamiento Día {day}</h3>

      {workouts[day].map((ex, i) => {
        const key = `${day}-${i}`;
        return (
          <div
            key={key}
            style={{ ...exerciseCard, opacity: done[key] ? 0.5 : 1 }}
          >
            <div style={{ fontSize: 28 }}>{ex.icon}</div>
            <div style={{ flex: 1, marginLeft: 12 }}>
              <strong>{ex.name}</strong>
              <div style={small}>💥 {ex.muscle}</div>
              <div style={small}>🔁 {ex.reps}</div>
              <div style={small}>🏋️ {ex.weight}</div>
              <div style={small}>⏱ {ex.rest}</div>
            </div>
            <input
              type="checkbox"
              checked={!!done[key]}
              onChange={() => toggle(key)}
            />
          </div>
        );
      })}

      <p style={footer}>RPE 6–7 · Sin fallo · Progreso ejercicio a ejercicio</p>
    </div>
  );
}

/* ================= ESTILOS ================= */
const container = { maxWidth: 420, margin: 'auto', padding: 16 };
const subtitle = { textAlign: 'center', color: '#666', fontSize: 14 };
const card = {
  border: '1px solid #ddd',
  borderRadius: 12,
  padding: 12,
  marginBottom: 12,
};
const input = { width: '100%', padding: 6, marginBottom: 8 };
const daySelector = { display: 'flex', justifyContent: 'center', gap: 8 };
const dayBtn = { padding: '6px 14px', border: 'none', borderRadius: 20 };
const exerciseCard = {
  display: 'flex',
  alignItems: 'flex-start',
  border: '1px solid #ddd',
  borderRadius: 14,
  padding: 12,
  marginBottom: 10,
};
const small = { fontSize: 12, color: '#555' };
const footer = {
  fontSize: 12,
  textAlign: 'center',
  color: '#777',
  marginTop: 12,
};
