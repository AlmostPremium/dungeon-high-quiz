import { useState } from "react";

const QUESTIONS = [
  {
    id: 1,
    text: "È ora di pranzo alla mensa della Dungeon High. Tutti i tavoli sono occupati tranne uno con un solo posto libero accanto a uno studente che non conosci. Cosa fai?",
    options: [
      { text: "Mi siedo e cerco di attaccare discorso — potrebbe essere interessante.", house: "Astuzia" },
      { text: "Mi siedo in silenzio e mangio per conto mio.", house: "Brama" },
      { text: "Chiedo ad alta voce se qualcuno ha posto libero al suo tavolo, così rompo il ghiaccio con più persone.", house: "Grinta" },
    ],
  },
  {
    id: 2,
    text: "Durante una lezione di Elementalismo, la professoressa Chur lancia una sfida: chi riesce a padroneggiare per primo la tecnica base ottiene punti bonus. Come ti approcci?",
    options: [
      { text: "Osservo gli altri fare qualche tentativo, poi agisco con le informazioni che ho raccolto.", house: "Astuzia" },
      { text: "Studio la teoria nel manuale prima di tentare qualsiasi cosa.", house: "Brama" },
      { text: "Ci provo subito, anche a rischio di sbagliare davanti a tutti.", house: "Grinta" },
    ],
  },
  {
    id: 3,
    text: "Trovi un portafoglio pieno di monete d'oro nel corridoio. Non c'è nessun nome, ma c'è una tessera studentesca di uno studente dell'anno superiore che non ti sta simpatico. Cosa fai?",
    options: [
      { text: "Lo consegno alla segreteria. Non è mio.", house: "Grinta" },
      { text: "Cerco di capire di chi è davvero e glielo restituisco direttamente, anche se non mi piace.", house: "Astuzia" },
      { text: "Lo consegno, ma mi assicuro che sappiano che sono stato io — potrebbe tornare utile.", house: "Brama" },
    ],
  },
  {
    id: 4,
    text: "Il tuo gruppo deve presentare un progetto collettivo. Un compagno ha fatto la sua parte in modo mediocre, ma è già troppo tardi per rifarla. La vostra valutazione dipende dal totale.",
    options: [
      { text: "Integro io il lavoro mancante senza dirgli nulla, la cosa più importante è il risultato.", house: "Brama" },
      { text: "Glielo dico chiaramente, anche se fa arrabbiare. Deve sapere per crescere.", house: "Grinta" },
      { text: "Trovo un modo per presentare il suo lavoro nel contesto migliore possibile — ci penso io alla retorica.", house: "Astuzia" },
    ],
  },
  {
    id: 5,
    text: "In una sessione pratica di Guerra Applicata, il professor Gornut ti mette di fronte a uno studente chiaramente più forte di te. Sai che perderai.",
    options: [
      { text: "Combatto comunque al massimo — meglio perdere con onore che non provarci.", house: "Grinta" },
      { text: "Uso ogni tattica a mia disposizione per sorprenderlo, anche le meno convenzionali.", house: "Astuzia" },
      { text: "Analizzo il suo stile nei primi secondi e cerco di trovare un'apertura logica.", house: "Brama" },
    ],
  },
  {
    id: 6,
    text: "Scopri che un tuo compagno sta copiando agli esami da mesi. Non è tuo amico, ma non ti ha fatto nulla di male. I professori non se ne sono accorti.",
    options: [
      { text: "Lo denuncio. Le regole esistono per tutti.", house: "Grinta" },
      { text: "Lo affronto direttamente e gli dico di smettere, senza andare dai professori.", house: "Astuzia" },
      { text: "Non sono affari miei. Se lo prendono, peggio per lui.", house: "Brama" },
    ],
  },
  {
    id: 7,
    text: "Il tuo gruppo è nel mezzo di un Dungeon. Un compagno è rimasto ferito gravemente. Continuare è rischioso, tornare indietro significa fallire la missione e perdere mesi di preparazione.",
    options: [
      { text: "Si torna indietro. Una vita vale più di qualsiasi missione.", house: "Grinta" },
      { text: "Valuto le probabilità reali: se c'è ancora una via percorribile, si va avanti supportando il ferito.", house: "Brama" },
      { text: "Cerco una terza opzione — mettere al sicuro il ferito e proseguire con chi può farlo.", house: "Astuzia" },
    ],
  },
  {
    id: 8,
    text: "Sei il responsabile di una missione. Per salvare un villaggio intero, dovreste sacrificare un avamposto di una decina di civili che non è possibile evacuare in tempo. Il gruppo si aspetta la tua decisione.",
    options: [
      { text: "Ordino di procedere. Dieci vite contro centinaia — la matematica è crudele ma chiara.", house: "Brama" },
      { text: "Rifiuto di abbandonare quei civili. Troviamo un altro modo, anche se richiede più rischi.", house: "Grinta" },
      { text: "Cerco di guadagnare tempo per trovare una soluzione alternativa prima di prendere una decisione definitiva.", house: "Astuzia" },
    ],
  },
  {
    id: 9,
    text: "Scopri che la Dungeon High nasconde informazioni importanti agli studenti — informazioni che potrebbero cambiare le scelte di molti. Zelgos stesso è coinvolto.",
    options: [
      { text: "Indago da solo per capire l'intera portata prima di agire.", house: "Brama" },
      { text: "Lo rendo pubblico subito. Le persone hanno il diritto di sapere.", house: "Grinta" },
      { text: "Uso l'informazione strategicamente — chi sa ha potere, e quel potere può fare del bene.", house: "Astuzia" },
    ],
  },
  {
    id: 10,
    text: "Un compagno che consideri come un fratello muore durante una missione per una scelta che hai preso tu. Non era sbagliata — ma è andata così. Come convivi con questo?",
    options: [
      { text: "Lo elaboro da solo, nel tempo. Il dolore non si condivide — si sopporta.", house: "Brama" },
      { text: "Non mi perdono facilmente, ma uso quel peso per non sbagliare mai più.", house: "Grinta" },
      { text: "Ne parlo con chi posso — portarlo dentro da solo non aiuta nessuno, men che meno me.", house: "Astuzia" },
    ],
  },
];

const HOUSES = {
  Brama: {
    label: "Casa Brama",
    subtitle: "Sotto il segno di Ramus",
    trait: "Magia · Conoscenza · Calcolo",
    color: "#8B5CF6",
    accent: "#C4B5FD",
    bg: "rgba(139,92,246,0.08)",
    icon: "✦",
    description:
      "Sei mosso dalla conoscenza. Agisci dopo aver pensato, pesi le conseguenze, e non ti spaventa prendere decisioni impopolari se le ritieni corrette. La tua forza è nell'intelletto — la tua ombra, il distacco.",
  },
  Grinta: {
    label: "Casa Grinta",
    subtitle: "Sotto il segno di Tyren",
    trait: "Forza · Onore · Azione",
    color: "#EF4444",
    accent: "#FCA5A5",
    bg: "rgba(239,68,68,0.08)",
    icon: "⚔",
    description:
      "Sei mosso dall'onore. Agisci, anche quando è difficile — soprattutto quando è difficile. Il tuo codice è inflessibile e la tua lealtà, assoluta. La tua forza è nel coraggio — la tua ombra, l'impulsività.",
  },
  Astuzia: {
    label: "Casa Astuzia",
    subtitle: "Sotto il segno di Arkai",
    trait: "Destrezza · Intuito · Strategia",
    color: "#10B981",
    accent: "#6EE7B7",
    bg: "rgba(16,185,129,0.08)",
    icon: "◈",
    description:
      "Sei mosso dall'intuito. Leggi le situazioni, le persone, le opportunità. Non ti irrigidisci davanti ai problemi — li aggiri, li reinterpreti, li risolvi con creatività. La tua forza è nell'adattamento — la tua ombra, l'ambiguità.",
  },
};

// Races — no default element, free choice except Geist (locked to subtype)
const RACE_DATA = {
  "Umano":     { geist: null },
  "Nano":      { geist: null },
  "Mezz'elfo": { geist: null },
  "Elfo":      { geist: null },
  "Orco":      { geist: null },
  "Draconico": { geist: null },
  "Xoriano":   { geist: null },
  "Geist":     { geist: true },
};

const GEIST_SUBTYPES = [
  { name: "FeuerGeist",   element: "Fuoco",     color: "#F97316", desc: "Spiriti del fuoco, ardenti e instancabili." },
  { name: "WasserGeist",  element: "Acqua",     color: "#3B82F6", desc: "Spiriti dell'acqua, mutevoli e profondi." },
  { name: "ErdeGeist",    element: "Terra",     color: "#84CC16", desc: "Spiriti della terra, solidi e radicati." },
  { name: "LuftGeist",    element: "Aria",      color: "#E2E8F0", desc: "Spiriti dell'aria, liberi e inafferrabili." },
  { name: "BlitzGeist",   element: "Fulmine",   color: "#EAB308", desc: "Spiriti del fulmine, veloci e imprevedibili." },
  { name: "NaturGeist",   element: "Natura",    color: "#10B981", desc: "Spiriti della natura, in armonia con il ciclo vitale." },
  { name: "SchwarzGeist", element: "Oscurità",  color: "#6B21A8", desc: "Spiriti dell'oscurità, enigmatici e incompresi." },
  { name: "LichtGeist",   element: "Luce",      color: "#FCD34D", desc: "Spiriti della luce pura — rari, quasi leggendari." },
  { name: "WesenGeist",   element: "Materia",   color: "#94A3B8", desc: "Spiriti della materia, plasmano il mondo fisico." },
  { name: "LiegenGeist",  element: "Vuoto",     color: "#7C3AED", desc: "Spiriti del vuoto, nati dal Grande Vuoto primordiale." },
];

const ELEMENTS = [
  { name: "Fuoco",     color: "#F97316", icon: "🔥", desc: "Passione, distruzione, rinascita." },
  { name: "Acqua",     color: "#3B82F6", icon: "💧", desc: "Adattamento, profondità, memoria." },
  { name: "Terra",     color: "#84CC16", icon: "🌿", desc: "Stabilità, resistenza, crescita." },
  { name: "Aria",      color: "#E2E8F0", icon: "🌬", desc: "Libertà, velocità, pensiero." },
  { name: "Fulmine",   color: "#EAB308", icon: "⚡", desc: "Potere, impulso, tempesta." },
  { name: "Natura",    color: "#10B981", icon: "🌱", desc: "Equilibrio, vita, ciclo." },
  { name: "Oscurità",  color: "#6B21A8", icon: "🌑", desc: "Segreto, confine, dualità." },
  { name: "Luce",      color: "#FCD34D", icon: "✨", desc: "Verità, guarigione, rivelazione." },
  { name: "Materia",   color: "#94A3B8", icon: "⬡", desc: "Forma, struttura, permanenza." },
  { name: "Vuoto",     color: "#7C3AED", icon: "◌", desc: "Origini, assenza, potenziale infinito." },
];

const RACES = Object.keys(RACE_DATA);

function ProgressBar({ current, total }) {
  const pct = Math.round((current / total) * 100);
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 12, color: "#6b7280", fontFamily: "'Cinzel', serif", letterSpacing: "0.1em" }}>
        <span>DOMANDA {current} DI {total}</span>
        <span>{pct}%</span>
      </div>
      <div style={{ height: 3, background: "rgba(255,255,255,0.08)", borderRadius: 2, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${pct}%`, background: "linear-gradient(90deg, #8B5CF6, #10B981)", transition: "width 0.5s ease", borderRadius: 2 }} />
      </div>
    </div>
  );
}

function Intro({ onStart }) {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [race, setRace] = useState("");
  const [gender, setGender] = useState("");
  const [geistSubtype, setGeistSubtype] = useState("");
  const [element, setElement] = useState("");
  const [error, setError] = useState("");

  const isGeist = race === "Geist";

  // When race changes, reset element/geist
  const handleRaceChange = (r) => {
    setRace(r);
    setGeistSubtype("");
    setElement("");
  };

  const handleGeistSubtype = (g) => {
    setGeistSubtype(g.name);
    setElement(g.element);
  };

  const handleStart = () => {
    if (!name.trim() || !surname.trim() || !race || !gender) {
      setError("Compila tutti i campi per proseguire.");
      return;
    }
    if (isGeist && !geistSubtype) {
      setError("Seleziona la sottorazza Geist.");
      return;
    }
    if (!element) {
      setError("Seleziona il tuo elemento.");
      return;
    }
    setError("");
    onStart({
      name: name.trim(),
      surname: surname.trim(),
      race: isGeist ? `${geistSubtype}` : race,
      gender,
      element,
    });
  };

  const inputStyle = {
    width: "100%",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 8,
    padding: "12px 16px",
    color: "#f1f5f9",
    fontFamily: "'EB Garamond', serif",
    fontSize: 16,
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  };

  const labelStyle = {
    display: "block",
    marginBottom: 8,
    fontSize: 11,
    color: "#9ca3af",
    fontFamily: "'Cinzel', serif",
    letterSpacing: "0.15em",
    textTransform: "uppercase",
  };

  const selectedEl = ELEMENTS.find(e => e.name === element);

  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div style={{ fontSize: 13, fontFamily: "'Cinzel', serif", letterSpacing: "0.3em", color: "#6b7280", marginBottom: 16 }}>ANNO 3760 P.D.</div>
        <h1 style={{ fontFamily: "'Cinzel Decorative', serif", fontSize: "clamp(28px, 6vw, 48px)", color: "#f1f5f9", margin: 0, lineHeight: 1.1, letterSpacing: "0.05em" }}>
          DUNGEON HIGH
        </h1>
        <div style={{ width: 60, height: 1, background: "linear-gradient(90deg, transparent, rgba(139,92,246,0.8), transparent)", margin: "20px auto" }} />
        <p style={{ fontFamily: "'EB Garamond', serif", fontSize: 17, color: "#9ca3af", maxWidth: 500, margin: "0 auto", lineHeight: 1.7 }}>
          Prima di varcare i cancelli della scuola, dobbiamo conoscerti. Rispondi con onestà — le Casate non si scelgono, si riconoscono.
        </p>
      </div>

      <div style={{ display: "grid", gap: 20, maxWidth: 520, margin: "0 auto" }}>
        {/* Nome / Cognome */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <label style={labelStyle}>Nome</label>
            <input style={inputStyle} value={name} onChange={e => setName(e.target.value)} placeholder="Es. Kael" />
          </div>
          <div>
            <label style={labelStyle}>Cognome</label>
            <input style={inputStyle} value={surname} onChange={e => setSurname(e.target.value)} placeholder="Es. Dawnveil" />
          </div>
        </div>

        {/* Razza */}
        <div>
          <label style={labelStyle}>Razza</label>
          <select style={{ ...inputStyle, cursor: "pointer" }} value={race} onChange={e => handleRaceChange(e.target.value)}>
            <option value="" disabled>Seleziona la tua razza</option>
            {RACES.map(r => <option key={r} value={r} style={{ background: "#1a1a2e" }}>{r}</option>)}
          </select>
        </div>

        {/* Geist subtype */}
        {isGeist && (
          <div>
            <label style={labelStyle}>Sottorazza Geist</label>
            <div style={{ display: "grid", gap: 10 }}>
              {GEIST_SUBTYPES.map(g => (
                <button
                  key={g.name}
                  onClick={() => handleGeistSubtype(g)}
                  style={{
                    padding: "14px 18px",
                    border: `1px solid ${geistSubtype === g.name ? g.color : "rgba(255,255,255,0.1)"}`,
                    borderRadius: 10,
                    background: geistSubtype === g.name ? `${g.color}18` : "rgba(255,255,255,0.03)",
                    color: geistSubtype === g.name ? g.color : "#9ca3af",
                    fontFamily: "'EB Garamond', serif",
                    fontSize: 15,
                    textAlign: "left",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
                  }}
                >
                  <span style={{ fontFamily: "'Cinzel', serif", fontSize: 13 }}>{g.name} — {g.element}</span>
                  <span style={{ fontSize: 13, opacity: 0.7 }}>{g.desc}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Sesso */}
        <div>
          <label style={labelStyle}>Sesso</label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
            {["Maschile", "Femminile", "Altro"].map(g => (
              <button
                key={g}
                onClick={() => setGender(g)}
                style={{
                  padding: "10px 8px",
                  border: `1px solid ${gender === g ? "#8B5CF6" : "rgba(255,255,255,0.12)"}`,
                  borderRadius: 8,
                  background: gender === g ? "rgba(139,92,246,0.15)" : "rgba(255,255,255,0.03)",
                  color: gender === g ? "#C4B5FD" : "#9ca3af",
                  fontFamily: "'EB Garamond', serif",
                  fontSize: 14,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Elemento */}
        {race && (
          <div>
            <label style={labelStyle}>Elemento di affinità</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {ELEMENTS.filter(el => {
                // Geist can only pick their subtype's element
                if (isGeist) return geistSubtype ? el.name === GEIST_SUBTYPES.find(g => g.name === geistSubtype)?.element : false;
                return true;
              }).map(el => (
                <button
                  key={el.name}
                  onClick={() => setElement(el.name)}
                  style={{
                    padding: "12px 14px",
                    border: `1px solid ${element === el.name ? el.color : "rgba(255,255,255,0.08)"}`,
                    borderRadius: 10,
                    background: element === el.name ? `${el.color}18` : "rgba(255,255,255,0.02)",
                    color: element === el.name ? el.color : "#6b7280",
                    fontFamily: "'EB Garamond', serif",
                    fontSize: 14,
                    textAlign: "left",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  }}
                >
                  <span style={{ fontSize: 16 }}>{el.icon} <span style={{ fontFamily: "'Cinzel', serif", fontSize: 12 }}>{el.name}</span></span>
                  <span style={{ fontSize: 12, opacity: 0.65 }}>{el.desc}</span>
                </button>
              ))}
            </div>
            {selectedEl && (
              <div style={{ marginTop: 10, padding: "10px 14px", background: `${selectedEl.color}12`, border: `1px solid ${selectedEl.color}33`, borderRadius: 8, fontFamily: "'EB Garamond', serif", fontSize: 14, color: selectedEl.color }}>
                {selectedEl.icon} Elemento scelto: <strong>{selectedEl.name}</strong> — {selectedEl.desc}
              </div>
            )}
          </div>
        )}

        {error && <p style={{ color: "#f87171", fontFamily: "'EB Garamond', serif", fontSize: 14, margin: 0, textAlign: "center" }}>{error}</p>}

        <button
          onClick={handleStart}
          style={{
            marginTop: 8,
            padding: "14px 32px",
            background: "linear-gradient(135deg, rgba(139,92,246,0.3), rgba(16,185,129,0.2))",
            border: "1px solid rgba(139,92,246,0.5)",
            borderRadius: 10,
            color: "#e2e8f0",
            fontFamily: "'Cinzel', serif",
            fontSize: 14,
            letterSpacing: "0.15em",
            cursor: "pointer",
            transition: "all 0.3s",
          }}
          onMouseEnter={e => { e.target.style.background = "linear-gradient(135deg, rgba(139,92,246,0.5), rgba(16,185,129,0.35))"; }}
          onMouseLeave={e => { e.target.style.background = "linear-gradient(135deg, rgba(139,92,246,0.3), rgba(16,185,129,0.2))"; }}
        >
          INIZIA IL TEST
        </button>
      </div>
    </div>
  );
}

function Question({ question, index, total, onAnswer, selected }) {
  return (
    <div>
      <ProgressBar current={index + 1} total={total} />
      <div style={{ marginBottom: 32 }}>
        <p style={{
          fontFamily: "'EB Garamond', serif",
          fontSize: "clamp(17px, 3vw, 21px)",
          color: "#e2e8f0",
          lineHeight: 1.65,
          margin: 0,
          fontStyle: "italic",
        }}>
          "{question.text}"
        </p>
      </div>
      <div style={{ display: "grid", gap: 12 }}>
        {question.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => onAnswer(opt.house)}
            style={{
              padding: "16px 20px",
              background: selected === opt.house ? "rgba(139,92,246,0.15)" : "rgba(255,255,255,0.03)",
              border: `1px solid ${selected === opt.house ? "rgba(139,92,246,0.6)" : "rgba(255,255,255,0.1)"}`,
              borderRadius: 10,
              color: selected === opt.house ? "#C4B5FD" : "#cbd5e1",
              fontFamily: "'EB Garamond', serif",
              fontSize: 16,
              textAlign: "left",
              cursor: "pointer",
              transition: "all 0.25s",
              lineHeight: 1.5,
              display: "flex",
              alignItems: "flex-start",
              gap: 14,
            }}
            onMouseEnter={e => { if (selected !== opt.house) e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
            onMouseLeave={e => { if (selected !== opt.house) e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
          >
            <span style={{ fontFamily: "'Cinzel', serif", fontSize: 12, color: selected === opt.house ? "#8B5CF6" : "#4b5563", minWidth: 20, paddingTop: 2 }}>
              {["A", "B", "C"][i]}
            </span>
            <span>{opt.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Result({ player, scores }) {
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const winner = sorted[0][0];
  const house = HOUSES[winner];
  const total = Object.values(scores).reduce((a, b) => a + b, 0);
  const el = ELEMENTS.find(e => e.name === player.element);

  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ marginBottom: 8, fontSize: 13, fontFamily: "'Cinzel', serif", letterSpacing: "0.25em", color: "#6b7280" }}>
        LA SCUOLA HA PARLATO
      </div>
      <h2 style={{ fontFamily: "'Cinzel Decorative', serif", fontSize: "clamp(24px,5vw,40px)", color: house.color, margin: "0 0 4px 0", letterSpacing: "0.05em" }}>
        {house.label}
      </h2>
      <div style={{ fontFamily: "'Cinzel', serif", fontSize: 13, color: house.accent, letterSpacing: "0.2em", marginBottom: 24, opacity: 0.8 }}>
        {house.subtitle}
      </div>

      <div style={{ fontSize: 64, lineHeight: 1, marginBottom: 24, textShadow: `0 0 40px ${house.color}88`, color: house.color }}>
        {house.icon}
      </div>

      <div style={{ marginBottom: 8, fontFamily: "'Cinzel', serif", fontSize: 12, letterSpacing: "0.2em", color: house.accent }}>
        {house.trait}
      </div>

      <div style={{
        background: house.bg,
        border: `1px solid ${house.color}33`,
        borderRadius: 12,
        padding: "20px 24px",
        margin: "24px 0",
        fontFamily: "'EB Garamond', serif",
        fontSize: 16,
        color: "#cbd5e1",
        lineHeight: 1.75,
        textAlign: "left",
      }}>
        {house.description}
      </div>

      {/* Elemento */}
      {el && (
        <div style={{
          background: `${el.color}10`,
          border: `1px solid ${el.color}33`,
          borderRadius: 12,
          padding: "16px 20px",
          marginBottom: 24,
          display: "flex",
          alignItems: "center",
          gap: 14,
          textAlign: "left",
        }}>
          <span style={{ fontSize: 32 }}>{el.icon}</span>
          <div>
            <div style={{ fontFamily: "'Cinzel', serif", fontSize: 11, letterSpacing: "0.2em", color: "#6b7280", marginBottom: 4 }}>ELEMENTO DI AFFINITÀ</div>
            <div style={{ fontFamily: "'Cinzel', serif", fontSize: 16, color: el.color }}>{el.name}</div>
            <div style={{ fontFamily: "'EB Garamond', serif", fontSize: 14, color: "#9ca3af", marginTop: 2 }}>{el.desc}</div>
          </div>
        </div>
      )}

      {/* Distribuzione */}
      <div style={{ margin: "28px 0" }}>
        <div style={{ fontSize: 11, fontFamily: "'Cinzel', serif", letterSpacing: "0.2em", color: "#6b7280", marginBottom: 16 }}>DISTRIBUZIONE ATTITUDINALE</div>
        {sorted.map(([h, score]) => {
          const hData = HOUSES[h];
          const pct = Math.round((score / total) * 100);
          return (
            <div key={h} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5, fontSize: 13, fontFamily: "'Cinzel', serif", letterSpacing: "0.1em" }}>
                <span style={{ color: hData.color }}>{h}</span>
                <span style={{ color: "#6b7280" }}>{pct}%</span>
              </div>
              <div style={{ height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 2, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${pct}%`, background: hData.color, borderRadius: 2, transition: "width 1s ease" }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Scheda player */}
      <div style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 10,
        padding: "16px 20px",
        fontFamily: "'EB Garamond', serif",
        fontSize: 14,
        color: "#9ca3af",
        lineHeight: 1.8,
        textAlign: "left",
      }}>
        <div><span style={{ color: "#6b7280", fontFamily: "'Cinzel', serif", fontSize: 11, letterSpacing: "0.15em" }}>NOME</span><br /><span style={{ color: "#e2e8f0", fontStyle: "italic", fontSize: 16 }}>{player.name} {player.surname}</span></div>
        <div style={{ marginTop: 8, display: "flex", gap: 24, flexWrap: "wrap" }}>
          <div><span style={{ color: "#6b7280", fontFamily: "'Cinzel', serif", fontSize: 11, letterSpacing: "0.15em" }}>RAZZA</span><br /><span style={{ color: "#cbd5e1" }}>{player.race}</span></div>
          <div><span style={{ color: "#6b7280", fontFamily: "'Cinzel', serif", fontSize: 11, letterSpacing: "0.15em" }}>SESSO</span><br /><span style={{ color: "#cbd5e1" }}>{player.gender}</span></div>
          <div><span style={{ color: "#6b7280", fontFamily: "'Cinzel', serif", fontSize: 11, letterSpacing: "0.15em" }}>ELEMENTO</span><br /><span style={{ color: el ? el.color : "#cbd5e1" }}>{player.element}</span></div>
          <div><span style={{ color: "#6b7280", fontFamily: "'Cinzel', serif", fontSize: 11, letterSpacing: "0.15em" }}>CASATA</span><br /><span style={{ color: house.color }}>{house.label}</span></div>
        </div>
      </div>
    </div>
  );
}

export default function DungeonHighQuiz() {
  const [phase, setPhase] = useState("intro");
  const [player, setPlayer] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [scores, setScores] = useState({ Brama: 0, Grinta: 0, Astuzia: 0 });

  const handleStart = (playerData) => {
    setPlayer(playerData);
    setPhase("quiz");
  };

  const handleAnswer = (house) => {
    setSelected(house);
    setTimeout(() => {
      const newScores = { ...scores, [house]: scores[house] + 1 };
      setScores(newScores);
      setAnswers([...answers, house]);
      setSelected(null);
      if (currentQ + 1 >= QUESTIONS.length) {
        setPhase("result");
      } else {
        setCurrentQ(currentQ + 1);
      }
    }, 400);
  };

  const handleRestart = () => {
    setPhase("intro");
    setPlayer(null);
    setCurrentQ(0);
    setAnswers([]);
    setSelected(null);
    setScores({ Brama: 0, Grinta: 0, Astuzia: 0 });
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0d0d16",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px 16px",
      fontFamily: "'EB Garamond', serif",
      position: "relative",
      overflow: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Cinzel+Decorative:wght@400;700&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap');
        * { box-sizing: border-box; }
        select option { background: #1a1a2e; color: #f1f5f9; }
        input::placeholder { color: #4b5563; }
        input:focus, select:focus { border-color: rgba(139,92,246,0.5) !important; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(139,92,246,0.3); border-radius: 3px; }
      `}</style>

      <div style={{ position: "fixed", top: "-20%", left: "-10%", width: 500, height: 500, background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "fixed", bottom: "-20%", right: "-10%", width: 600, height: 600, background: "radial-gradient(circle, rgba(16,185,129,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{
        width: "100%",
        maxWidth: 620,
        background: "rgba(255,255,255,0.025)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 20,
        padding: "clamp(24px, 5vw, 48px)",
        position: "relative",
        zIndex: 1,
      }}>
        {phase === "intro" && <Intro onStart={handleStart} />}
        {phase === "quiz" && (
          <Question
            question={QUESTIONS[currentQ]}
            index={currentQ}
            total={QUESTIONS.length}
            onAnswer={handleAnswer}
            selected={selected}
          />
        )}
        {phase === "result" && (
          <>
            <Result player={player} scores={scores} />
            <button
              onClick={handleRestart}
              style={{
                marginTop: 24,
                width: "100%",
                padding: "12px",
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 10,
                color: "#6b7280",
                fontFamily: "'Cinzel', serif",
                fontSize: 12,
                letterSpacing: "0.15em",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => { e.target.style.color = "#9ca3af"; e.target.style.borderColor = "rgba(255,255,255,0.2)"; }}
              onMouseLeave={e => { e.target.style.color = "#6b7280"; e.target.style.borderColor = "rgba(255,255,255,0.1)"; }}
            >
              RICOMINCIA
            </button>
          </>
        )}
      </div>
    </div>
  );
}
