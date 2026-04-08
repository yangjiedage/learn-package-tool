import React, { useState } from 'react';

const App = () => {
    const [count, setCount] = useState(0);
    const code = `
        import React, { useState } from 'react';
    `;
    // console.log(parseCode(code));
    return (
        <div>
            <h1>qiankun Hello World from React!</h1>
            <p>Try editing this text to see HMR in action.</p>
            <h2>ZED</h2>
            <p>Counter: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    );
};

export default App;
