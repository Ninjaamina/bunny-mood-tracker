import React, { useEffect, useRef, useState } from "react";

// main app component
export default function App() {
  // key for localStorage
  const STORAGE_KEY = "petMoodEntries_v1";

  // state variables
  const [entries, setEntries] = useState([]); // stores all mood entries
  const [mood, setMood] = useState(""); // current mood selected
  const [note, setNote] = useState(""); // note text
  const [photo, setPhoto] = useState(null); // photo URL
  const fileRef = useRef(null); // reference for file input

  // load entries from localStorage when app first loads
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setEntries(JSON.parse(raw));
  }, []);

  // save entries to localStorage whenever entries change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  // mood options to pick from
  const moodOptions = [
    { label: "ʜᴀᴘᴘʏ", emoji: "૮ ˶ᵔ ᵕ ᵔ˶ ა" },
    { label: "ꜱᴀᴅ", emoji: "૮ •̥ ᵕ •̥ ა" },
    { label: "ꜱʟᴇᴇᴘʏ", emoji: "૮ -̥ ᵕ -̥ ა" },
    { label: "ꜱɪᴄᴋ", emoji: "૮ ༎ຶ ᵕ ༎ຶ ა" },
    { label: "ʟᴏᴠᴇᴅ", emoji: "૮ ๑♡ ᵕ ♡๑ ა" },
    { label: "ᴇxᴄɪᴛᴇᴅ", emoji: "૮ •ω• ა" },
    { label: "ᴇɴᴇʀɢᴇᴛɪᴄ", emoji: "૮ ᵔᴥᵔ ა" },
  ];

  // handle image upload
  function handleFileChange(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return; // do nothing if no file
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result); // save photo as URL
    reader.readAsDataURL(f); // convert file to URL
  }

  // reset form inputs
  function clearForm() {
    setMood("");
    setNote("");
    setPhoto(null);
    if (fileRef.current) fileRef.current.value = "";
  }

  // save a new entry
  function saveEntry() {
    if (!mood) return; // require a mood
    const entry = {
      id: Date.now(), // unique ID
      dateISO: new Date().toISOString(), // timestamp
      mood,
      note: note.trim(),
      photo,
    };
    setEntries([entry, ...entries]); // add to top of list
    clearForm(); // reset form
  }

  // delete an entry
  function deleteEntry(id) {
    if (!confirm("are you sure you want to delete? :( ")) return;
    setEntries(entries.filter((e) => e.id !== id));
  }

  // export entries as JSON
  function exportEntries() {
    const data = JSON.stringify(entries, null, 2); // convert to text
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "pet-mood-entries.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  // import entries from JSON file
  function importJsonFile(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!Array.isArray(parsed)) throw new Error("Invalid file format");
        setEntries([...parsed, ...entries]); // add imported entries
        alert(`Imported ${parsed.length} entries.`);
      } catch (err) {
        alert("Import failed: " + err.message);
      }
    };
    reader.readAsText(f);
    e.target.value = "";
  }

  // format timestamp to readable string
  function formatDate(iso) {
    return new Date(iso).toLocaleString();
  }

  return (
    <div style={{ padding: 28, minHeight: "100vh", background: "#fffefc", fontFamily: "'Patrick Hand'", 
    fontSize: 24, lineHeight: 1.4, color: "#333"
     }}>
      <h1 style={{ color: "#ff77b5" }}>  BUNNY MOOD TRACKER   Ꮚ  ܸ ◞ . ◟𓂂꒱ </h1>

      <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
        {/* LEFT COLUMN: log new mood */}
        <div style={{ flex: 1, minWidth: 280, padding: 12, background: "#fff", borderRadius: 12 }}>
          <h2> ꒰ ᐢ｡- ༝ -｡ᐢ ꒱ LOG HERE ෆ </h2>

          {/* mood buttons */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {moodOptions.map((mo) => (
              <button
                key={mo.emoji}
                onClick={() => setMood(mo.emoji)}
                style={{
                  padding: 10,
                  fontSize: 20,
                  borderRadius: 10,
                  background: mood === mo.emoji ? "#ffd6e8" : "#fff8f8",
                  color: "#ff77b5"
                }}
              >
                {mo.emoji} {mo.label}
              </button>
            ))}
          </div>

          {/* note input */}
          <textarea
            placeholder="𝚊𝚍𝚍 𝚊 𝚗𝚘𝚝𝚎 (𝚘𝚙𝚝𝚒𝚘𝚗𝚊𝚕 !!)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            style={{ width: "100%", marginTop: 12, padding: 8, borderRadius: 16, boxShadow:"0 4px 10px rgba (0,0,0,0.5)" }}
          />

          {/* photo upload */}
          <div style={{ marginTop: 8 }}>
            <input type="file" accept="image/*" ref={fileRef} onChange={handleFileChange} />
            {photo && <img src={photo} alt="preview" style={{ width: "100%", marginTop: 8, borderRadius: 10 }} />}
          </div>

          {/* buttons */}
          <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
            <button onClick={saveEntry} disabled={!mood} style={{ padding: 8, background: "#ff77b5", color: "white", borderRadius: 10 }}>𝖲𝖠𝖵𝖤 </button>
            <button onClick={clearForm} style={{ padding: 8, background: "#fff", border: "1px solid #ff77b5", borderRadius: 10 }}>𝖢𝖫𝖤𝖠𝖱</button>
            <button onClick={exportEntries} style={{ padding: 8, background: "#fff", border: "1px solid #ff77b5", borderRadius: 10, marginLeft: "auto" }}>𝖤𝖷𝖯𝖮𝖱𝖳</button>
            <label style={{ padding: 8, background: "#fff", border: "1px solid #ff77b5", borderRadius: 10, cursor: "pointer" }}>
            𝖨𝖬𝖯𝖮𝖱𝖳
              <input type="file" accept="application/json" onChange={importJsonFile} style={{ display: "none" }} />
            </label>
          </div>
        </div>

        {/* RIGHT COLUMN: recent entries */}
        <div style={{ flex: 1, minWidth: 280, padding: 12, background: "#fff", borderRadius: 12 }}>
          <h2>RECENT ENTRIES ᡣ 𓈒⋅ ⩊ ⋅𓈒ྀིა ͏  </h2>
          {entries.length === 0 && <p>ꘟ No entries yet! 🪞 ꘩</p>}
          {entries.map((en) => (
            <div key={en.id} style={{ display: "flex", gap: 12, marginBottom: 12, border: "1px solid #f0c6d7", borderRadius: 10, padding: 8 }}>
              <div style={{ fontSize: 32 }}>{en.mood}</div>
              <div style={{ flex: 1 }}>
                <div>{en.note || <em>No note</em>}</div>
                <div style={{ fontSize: 12, color: "#7b6f72" }}>{formatDate(en.dateISO)}</div>
                {en.photo && <img src={en.photo} alt="pet" style={{ width: 140, height: 120, marginTop: 4, borderRadius: 10, objectFit: "cover" }} />}
              </div>
              <button onClick={() => deleteEntry(en.id)} style={{ background: "#ff7b7b", borderRadius: 8, color: "white", padding: 4 }}>DELETE ˖˙ </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
