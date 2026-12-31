import { useState } from 'react';
import { PROJECTS } from '../data/projects';

const EXPLORER_FOLDERS = [
  {
    id: 'cartvia',
    label: 'CartVia/',
    type: 'folder',
    meta: 'IoT + Spring Boot + Kotlin',
    files: [
      {
        name: 'README.md',
        content: PROJECTS[0].description,
      },
      {
        name: 'architecture.txt',
        content: PROJECTS[0].architecture.join('\n'),
      },
      {
        name: 'status.log',
        content: PROJECTS[0].consoleOutput.join('\n'),
      },
    ],
  },
  {
    id: 'theia',
    label: 'T.H.E.I.A/',
    type: 'folder',
    meta: 'Python + C++ + Electron + React',
    files: [
      {
        name: 'README.md',
        content: PROJECTS[1].description,
      },
      {
        name: 'architecture.txt',
        content: PROJECTS[1].architecture.join('\n'),
      },
      {
        name: 'status.log',
        content: PROJECTS[1].consoleOutput.join('\n'),
      },
    ],
  },
  {
    id: 'notes',
    label: 'studio_notes/',
    type: 'folder',
    meta: 'Local workspace notes',
    files: [
      {
        name: 'focus.txt',
        content:
          'Current focus: Connecting hardware, mobile, and backend layers cleanly without over-engineering.',
      },
      {
        name: 'philosophy.txt',
        content:
          'Always curious. Always experimenting. Always building. Understanding how systems connect.',
      },
    ],
  },
];

export function FileExplorer() {
  const [selectedFolderId, setSelectedFolderId] = useState('cartvia');
  const [selectedFileName, setSelectedFileName] = useState('README.md');

  const activeFolder =
    EXPLORER_FOLDERS.find((f) => f.id === selectedFolderId) || EXPLORER_FOLDERS[0];
  const activeFile =
    activeFolder.files.find((f) => f.name === selectedFileName) || activeFolder.files[0];

  const handleFolderSelect = (folder) => {
    setSelectedFolderId(folder.id);
    setSelectedFileName(folder.files[0].name);
  };

  return (
    <div className="file-explorer" aria-label="Interactive Project File Explorer">
      <div className="file-explorer__sidebar">
        <p className="eyebrow" style={{ marginBottom: '10px' }}>
          ~/realtej/workspace
        </p>
        <div className="file-explorer__folders" role="tablist" aria-label="Project folders">
          {EXPLORER_FOLDERS.map((folder) => (
            <button
              key={folder.id}
              type="button"
              role="tab"
              aria-selected={selectedFolderId === folder.id}
              className={`explorer-folder ${
                selectedFolderId === folder.id ? 'explorer-folder--active' : ''
              }`}
              onClick={() => handleFolderSelect(folder)}
            >
              <span className="explorer-folder__icon" aria-hidden="true">
                {selectedFolderId === folder.id ? '📂' : '📁'}
              </span>
              <span>{folder.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="file-explorer__main">
        <div className="file-explorer__filelist">
          {activeFolder.files.map((file) => (
            <button
              key={file.name}
              type="button"
              className={`explorer-file-tab ${
                activeFile.name === file.name ? 'explorer-file-tab--active' : ''
              }`}
              onClick={() => setSelectedFileName(file.name)}
            >
              {file.name}
            </button>
          ))}
          <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>
            {activeFolder.meta}
          </span>
        </div>

        <pre className="file-explorer__preview">{activeFile.content}</pre>
      </div>
    </div>
  );
}
