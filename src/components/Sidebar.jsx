import React, { useState } from 'react';
import { usePlayground } from './PlaygroundContext';

const Sidebar = () => {
    const { snippets, setCurrentCode, deleteSnippet } = usePlayground();
    const [filterTag, setFilterTag] = useState("All");

    const filteredSnippets = filterTag === "All"
        ? snippets
        : snippets.filter(s => s.tags === filterTag);

    return (
        <aside className="sidebar">
            <h3>Saved Library</h3>
            <div className="filter-tabs">
                {["All", "General", "Array", "Object", "Logic"].map(t => (
                    <button key={t} className={filterTag === t ? 'active-tab' : ''} onClick={() => setFilterTag(t)}>
                        {t}
                    </button>
                ))}
            </div>

            <div className="snippet-list">
                {filteredSnippets.length === 0 ? <p className="empty">No snippets saved.</p> : null}
                {filteredSnippets.map(s => (
                    <div key={s.id} className="snippet-item">
                        <div className="snip-info" onClick={() => setCurrentCode(s.code)}>
                            <h4>{s.title}</h4>
                            <span className="tag-label">{s.tags}</span>
                        </div>
                        <button className="del-snip" onClick={() => deleteSnippet(s.id)}>🗑️</button>
                    </div>
                ))}
            </div>
        </aside>
    );
};

export default Sidebar;