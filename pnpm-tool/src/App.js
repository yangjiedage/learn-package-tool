import React, { useState } from 'react';
import { parse } from '@babel/parser';

function parseCode(code) {
    console.log('parse', parse);
    return parse(code, { sourceType: 'module', plugins: ['jsx'] });
}

const App = () => {
    const [count, setCount] = useState(0);
    const code = `
        import React, { useState } from 'react';
    `;
    console.log(parseCode(code));
    return (
        <div>
            <h1>pnpm Hello World from React!</h1>
            <p>Try editing this text to see HMR in action.</p>
            <p>Counter: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    );
};

export default App;
