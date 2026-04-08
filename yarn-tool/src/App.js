import React, { useState } from 'react';

const App = () => {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h1>yarn Hello World from React!</h1>
            <p>Try editing this text to see HMR in action.</p>
            <p>Counter: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    );
};

export default App;
