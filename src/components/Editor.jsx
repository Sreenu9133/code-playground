import React, { useState } from 'react';
import { usePlayground } from './PlaygroundContext';

const Editor = () => {
    const { currentCode, setCurrentCode, output, runCode, saveSnippet } = usePlayground();
    const [title, setTitle] = useState("");
    const [tag, setTag] = useState("General");

    const handleSave = () => {
        saveSnippet(title, tag);
        setTitle("");
    };

    return (
        <div className="editor-panel">
            <div className="panel-header">
                <h3>Script Editor ⚡</h3>
                <button className="run-btn" onClick={() => runCode(currentCode)}>Run Code ▶</button>
            </div>

            <textarea
                value={currentCode}
                onChange={(e) => setCurrentCode(e.target.value)}
                spellCheck="false"
                className="code-textarea"
            />

            <div className="console-wrapper">
                <h4>Console Output:</h4>
                <div className="console-box">
                    {output.map((log, index) => (
                        <p key={index} className={log.startsWith('Error:') ? 'log-err' : 'log-out'}>
                            &gt; {log}
                        </p>
                    ))}
                </div>
            </div>

            <div className="save-box">
                <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Snippet Title..." />
                <select value={tag} onChange={e => setTag(e.target.value)}>
                    <option value="General">General</option>
                    <option value="Array">Array</option>
                    <option value="Object">Object</option>
                    <option value="Logic">Logic</option>
                </select>
                <button onClick={handleSave}>Save Snippet Save 💾</button>
            </div>
        </div>
    );
};

export default Editor;