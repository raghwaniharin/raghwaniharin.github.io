import React from 'react';

const educationData = [
  {
    institution: 'Unitec Institute of Technology',
    degree: 'Master of Technology',
    status: 'Currently Studying',
  },
  {
    institution: 'Waikato Institute of Technology',
    degree: 'Bachelor of Applied Information Technology',
    specialization: 'Software Development Pathway',
    graduation: 'May 2026',
  },
  {
    institution: 'University of Nairobi',
    degree: 'Bachelors of Computer Science',
    completed: 'First Year',
  },
  {
    institution: 'S.C.L.P SAMAJ SCHOOL - Nairobi',
    qualifications: [
      {
        degree: 'International A Levels - PEARSON',
        specialization: 'ENGINEERING AND COMPUTING',
        graduation: 'JULY 2021',
      },
      {
        degree: 'IGCSE O Levels - EDEXCEL',
        specialization: 'SCIENCES AND COMPUTING',
        graduation: 'JULY 2019',
      },
    ],
  },
];

// Turn one school into the lines of a plain text file.
const buildLines = (item) => {
  const lines = [{ type: 'heading', text: item.institution }];
  (item.qualifications || [item]).forEach((q, i) => {
    if (i > 0) lines.push({ type: 'blank' });
    lines.push({ type: 'degree', text: q.degree });
    if (q.specialization) lines.push({ type: 'detail', label: 'Specialization', text: q.specialization });
    if (q.graduation) lines.push({ type: 'detail', label: 'Graduation', text: q.graduation });
    if (q.completed) lines.push({ type: 'detail', label: 'Completed', text: q.completed });
    if (q.status) lines.push({ type: 'detail', label: 'Status', text: q.status, highlight: true });
  });
  return lines;
};

const fileName = (name) =>
  name.toLowerCase().split(' - ')[0].replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.txt';

const MENU = ['File', 'Edit', 'Search', 'View', 'Encoding', 'Language', 'Settings', 'Tools', 'Macro', 'Run', 'Plugins', 'Window', '?'];

const NotepadWindow = ({ item }) => {
  const lines = buildLines(item);
  const file = fileName(item.institution);
  const length = lines.reduce((n, l) => n + (l.text ? l.text.length : 0), 0);

  return (
    <div className="npp-window">
      <div className="npp-titlebar">
        <span className="npp-icon" />
        <span className="npp-title">C:\Users\Harin\Documents\education\{file} - Notepad++</span>
        <span className="win-controls"><i>&#8212;</i><i>&#9744;</i><i>&#10005;</i></span>
      </div>
      <div className="npp-menu">
        {MENU.map((m) => <span key={m}>{m}</span>)}
      </div>
      <div className="npp-tabs">
        <span className="npp-tab">{file} <b>&#10005;</b></span>
      </div>
      <div className="npp-editor">
        {lines.map((l, i) => (
          <div key={i} className={`npp-line npp-${l.type}`}>
            <span className="npp-num">{i + 1}</span>
            <span className="npp-text">
              {l.type === 'heading' && <>## {l.text}</>}
              {l.type === 'degree' && <>{'   '}{l.text}</>}
              {l.type === 'detail' && (
                <>
                  {'   '}<span className="npp-key">{l.label}:</span>{' '}
                  <span className={l.highlight ? 'npp-highlight' : undefined}>{l.text}</span>
                </>
              )}
              {l.type === 'blank' && '\u00a0'}
            </span>
          </div>
        ))}
      </div>
      <div className="npp-status">
        <span>Normal text file</span>
        <span>length : {length}    lines : {lines.length}</span>
        <span>Ln : 1    Col : 1    Pos : 1</span>
        <span>Windows (CR LF)</span>
        <span>UTF-8</span>
        <span>INS</span>
      </div>
    </div>
  );
};

const Education = () => (
  <div>
    <div className="pgtitle" id="education">
      <h1>Education</h1>
    </div>

    <div className="section-window window-stack">
      {educationData.map((item) => (
        <NotepadWindow key={item.institution} item={item} />
      ))}
    </div>
  </div>
);

export default Education;
