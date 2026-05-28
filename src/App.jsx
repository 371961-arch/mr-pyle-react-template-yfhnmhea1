import React, { useState } from 'react';

export default function App() {
  // Static placeholder state for Day 1 visual representation
  const [deck, setDeck] = useState([
    { id: 1, name: "Fire Dragon", type: "Creature", cost: 5, quantity: 2 },
    { id: 2, name: "Fireball", type: "Spell", cost: 2, quantity: 3 },
    { id: 3, name: "Fire Energy", type: "Resource", cost: 0, quantity: 4 },
  ]);

  const handleReset = () => {
    alert("Reset button clicked! (Logic will be hooked up on Day 2)");
  };

  const handleSubmitPlaceholder = (e) => {
    e.preventDefault();
    alert("Form submitted! (Logic will be hooked up on Day 2)");
  };

  return (
    <div style={styles.appContainer}>
      <header style={styles.header}>
        <div style={styles.guideSection}>
          <h1 style={styles.mainTitle}>⚔️ TCG Deck Builder & Smart Analyzer</h1>
          <div style={styles.miniGuide}>
            <strong>How to Use This App:</strong>
            <ol style={styles.guideList}>
              <li>Enter card details in the <strong>Input Panel</strong> and click Add.</li>
              <li>Watch the <strong>Smart Analyzer</strong> check your deck capacity and resource ratios.</li>
              <li>Save your progress using the <strong>Download JSON</strong> button at the bottom.</li>
            </ol>
          </div>
        </div>
        <button onClick={handleReset} style={styles.resetButton}>
          🔄 Reset Board
        </button>
      </header>

      <main style={styles.mainLayout}>
        <section style={styles.inputPanel}>
          <h2 style={styles.sectionTitle}>📥 Card Input Panel</h2>
          <form onSubmit={handleSubmitPlaceholder} style={styles.form}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Card Name:</label>
              <input type="text" placeholder="e.g., Pikachu, Black Lotus" style={styles.input} required />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Card Type:</label>
              <select style={styles.select} required>
                <option value="">-- Select Type --</option>
                <option value="Creature">Creature / Monster</option>
                <option value="Spell">Spell / Action</option>
                <option value="Resource">Energy / Resource</option>
              </select>
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Casting Cost:</label>
              <input type="number" placeholder="0" min="0" style={styles.input} required />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Quantity (1-4):</label>
              <input type="number" placeholder="1" min="1" max="4" style={styles.input} required />
            </div>
            <button type="submit" style={styles.addButton}>➕ Add Card to Deck</button>
          </form>
        </section>

        <section style={styles.outputPanel}>
          <h2 style={styles.sectionTitle}>📊 Deck Statistics & List</h2>
          <div style={styles.analyzerGrid}>
            <div style={{ ...styles.statusCard, ...styles.statusValid }}>
              <h3>Deck Size Status</h3>
              <p style={styles.statusText}>9 / 60 Cards</p>
              <small>⚠️ Must be exactly 60 to be legal.</small>
            </div>
            <div style={{ ...styles.statusCard, ...styles.statusWarning }}>
              <h3>Resource Ratio Check</h3>
              <p style={styles.statusText}>44.4% Energy</p>
              <small>⚠️ Low resource risk! Keep an eye on your ratios.</small>
            </div>
          </div>

          <div style={styles.deckListContainer}>
            <h3>Current Deck List</h3>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Card Name</th>
                  <th style={styles.th}>Type</th>
                  <th style={styles.th}>Cost</th>
                  <th style={styles.th}>Qty</th>
                </tr>
              </thead>
              <tbody>
                {deck.map((card) => (
                  <tr key={card.id}>
                    <td style={styles.td}><strong>{card.name}</strong></td>
                    <td style={styles.td}>{card.type}</td>
                    <td style={styles.td}>{card.cost}</td>
                    <td style={styles.td}>x{card.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={styles.persistenceContainer}>
            <button style={styles.saveButton}>💾 Download .JSON Save</button>
            <button style={styles.loadButton}>📂 Load .JSON File</button>
          </div>
        </section>
      </main>
    </div>
  );
}

const styles = {
  appContainer: { fontFamily: 'sans-serif', maxWidth: '1200px', margin: '0 auto', padding: '20px', backgroundColor: '#f9f9f9', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: '20px', borderRadius: '8px', marginBottom: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' },
  mainTitle: { margin: 0, color: '#2c3e50' },
  miniGuide: { backgroundColor: '#eef2f3', padding: '12px', borderRadius: '6px', fontSize: '14px', marginTop: '10px' },
  guideList: { margin: '5px 0 0 20px', padding: 0 },
  resetButton: { backgroundColor: '#e74c3c', color: '#fff', border: 'none', padding: '12px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
  mainLayout: { display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '20px' },
  inputPanel: { backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' },
  outputPanel: { backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', gap: '20px' },
  sectionTitle: { margin: '0 0 20px 0', borderBottom: '2px solid #3498db', paddingBottom: '8px', color: '#2c3e50' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  formGroup: { display: 'flex', flexDirection: 'column', gap: '5px' },
  label: { fontSize: '14px', color: '#555' },
  input: { padding: '10px', borderRadius: '4px', border: '1px solid #ccc' },
  select: { padding: '10px', borderRadius: '4px', border: '1px solid #ccc', backgroundColor: '#fff' },
  addButton: { backgroundColor: '#3498db', color: '#fff', border: 'none', padding: '12px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' },
  analyzerGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' },
  statusCard: { padding: '15px', borderRadius: '6px', color: '#fff' },
  statusValid: { backgroundColor: '#2ecc71' },
  statusWarning: { backgroundColor: '#f39c12' },
  statusText: { fontSize: '24px', fontWeight: 'bold', margin: '5px 0' },
  deckListContainer: { border: '1px solid #eee', borderRadius: '6px', padding: '15px' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', padding: '10px', borderBottom: '2px solid #eee' },
  td: { padding: '10px', borderBottom: '1px solid #eee' },
  persistenceContainer: { display: 'flex', gap: '15px', marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid #eee' },
  saveButton: { flex: 1, backgroundColor: '#27ae60', color: '#fff', border: 'none', padding: '12px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' },
  loadButton: { flex: 1, backgroundColor: '#8e44ad', color: '#fff', border: 'none', padding: '12px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' },
};