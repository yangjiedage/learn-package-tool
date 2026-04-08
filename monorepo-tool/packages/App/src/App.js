import React, { useState } from 'react';
import { Button } from 'shared-component';

const App = () => {
    const [count, setCount] = useState(0);
    return (
        <div>
            <h1>pnpm Hello World from React!</h1>
            <p>Try editing this text to see HMR in action.</p>
            <p>Counter: {count}</p>
            <Button type="primary" onClick={() => setCount(count + 1)}>Increment</Button>
        </div>
    );
};

export default App;
