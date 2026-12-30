import { useState } from 'react';

const COMMAND_RESPONSES = {
  help: [
    'commands: whoami, status, projects, stack, philosophy, coffee, meow, clear',
  ],
  whoami: [
    'name     : Sarthak Bhujbal (@realtej)',
    'role     : Aspiring Full Stack Developer',
    'edu      : Diploma in Computer Engg. (2024–2027)',
    'location : Pune, India',
  ],
  status: [
    'active_builds : CartVia (IoT + Spring Boot), T.H.E.I.A (Desktop AI)',
    'availability  : Open to learning, projects & collaboration',
  ],
  projects: [
    '[01] CartVia    — Smart IoT trolley + Spring Boot + Android',
    '[02] T.H.E.I.A  — Windows-first AI desktop assistant',
  ],
  stack: [
    'core      : Java, Spring Boot, MySQL, JavaScript, Python',
    'learning  : React, Kotlin, C++, Spring Security, JWT',
    'exploring : WebSockets, AI/ML, IoT, Blender, Unity',
  ],
  philosophy: [
    '"I don\'t want to just learn a bunch of technologies.',
    ' I want to understand how they connect and work together."',
  ],
  coffee: [
    '☕ brewing warm masala chai... [██████████] 100%',
    'ready to ship clean code.',
  ],
  meow: [
    '(=^･ω･^=)  purr... the studio cat approves your curiosity.',
  ],
};

const QUICK_COMMANDS = ['whoami', 'status', 'projects', 'stack', 'coffee'];

export function HeroTerminal() {
  const [history, setHistory] = useState([
    { cmd: 'whoami', lines: COMMAND_RESPONSES.whoami },
    { cmd: 'status', lines: COMMAND_RESPONSES.status },
  ]);
  const [input, setInput] = useState('');

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    const lines = COMMAND_RESPONSES[cmd] || [
      `command not found: ${cmd}. Type "help" for available commands.`,
    ];
    setHistory((prev) => [...prev.slice(-4), { cmd, lines }]);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <aside className="terminal-window" aria-label="Interactive Developer Terminal">
      <div className="window-chrome">
        <div className="window-chrome__dots" aria-hidden="true">
          <span className="window-dot window-dot--red" />
          <span className="window-dot window-dot--amber" />
          <span className="window-dot window-dot--olive" />
        </div>
        <span className="window-chrome__title">realtej@studio:~/portfolio</span>
        <span className="tag tag--brass">LIVE</span>
      </div>

      <div className="terminal-window__body">
        <div className="terminal-window__output" aria-live="polite">
          {history.length === 0 ? (
            <p className="terminal-line terminal-line--muted">
              Terminal cleared. Click a command below or type &quot;help&quot;.
            </p>
          ) : (
            history.map((entry, idx) => (
              <div key={`${entry.cmd}-${idx}`} className="terminal-block">
                <div className="terminal-prompt-line">
                  <span className="terminal-prompt-symbol">›</span>
                  <span>{entry.cmd}</span>
                </div>
                {entry.lines.map((line, lineIdx) => (
                  <p key={lineIdx} className="terminal-line">
                    {line}
                  </p>
                ))}
              </div>
            ))
          )}
        </div>

        <div className="terminal-chips" aria-label="Quick terminal commands">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              className="terminal-chip"
              onClick={() => runCommand(cmd)}
            >
              $ {cmd}
            </button>
          ))}
        </div>

        <form className="terminal-input-row" onSubmit={handleSubmit}>
          <span className="terminal-prompt-symbol" aria-hidden="true">›</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type help, meow, clear..."
            aria-label="Terminal command input"
            className="terminal-input"
          />
        </form>
      </div>
    </aside>
  );
}
