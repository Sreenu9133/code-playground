import React from 'react';
import { PlaygroundProvider } from './components/PlaygroundContext';
import Sidebar from './components/Sidebar';
import Editor from './components/Editor';
import './App.css';

function App() {
  return (
    <PlaygroundProvider>
      <div className="ide-container">
        <Sidebar />
        <Editor />
      </div>
    </PlaygroundProvider>
  );
}

export default App;