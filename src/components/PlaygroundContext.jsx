import React, { createContext, useState, useContext, useEffect } from 'react';

const PlaygroundContext = createContext();

export const PlaygroundProvider = ({ children }) => {
    const [snippets, setSnippets] = useState(() => {
        return JSON.parse(localStorage.getItem('dev-snippets')) || [];
    });
    const [currentCode, setCurrentCode] = useState(`// Write your JS code here\nconst a = 10;\nconst b = 20;\nconsole.log("Sum is:", a + b);`);
    const [output, setOutput] = useState([]);

    useEffect(() => {
        localStorage.setItem('dev-snippets', JSON.stringify(snippets));
    }, [snippets]);

    const runCode = (codeToRun) => {
        const originalLog = console.log;
        let logs = [];

        console.log = (...args) => {
            logs.push(args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : arg).join(' '));
        };

        try {
            new Function(codeToRun)();
            setOutput(logs.length ? logs : ["Code executed successfully, but nothing was logged."]);
        } catch (error) {
            setOutput([`Error: ${error.message}`]);
        }

        console.log = originalLog;
    };

    const saveSnippet = (title, tags) => {
        if (!title) return;
        setSnippets([...snippets, { id: Date.now(), title, code: currentCode, tags }]);
    };

    const deleteSnippet = (id) => {
        setSnippets(snippets.filter(s => s.id !== id));
    };

    return (
        <PlaygroundContext.Provider value={{ snippets, currentCode, setCurrentCode, output, runCode, saveSnippet, deleteSnippet }}>
            {children}
        </PlaygroundContext.Provider>
    );
};

export const usePlayground = () => useContext(PlaygroundContext);