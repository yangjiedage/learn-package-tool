import React, { useState } from 'react';

const App = () => {
    const [count, setCount] = useState(0);
    
    const loadSubApp = () => {
        window.history.pushState(null, null, '/pnpm-tool');
        window.dispatchEvent(new PopStateEvent('popstate'));
    };
    
    const unloadSubApp = () => {
        window.history.pushState(null, null, '/');
        window.dispatchEvent(new PopStateEvent('popstate'));
    };

    console.log('host window', window);
    
    return (
        <div>
            <h1>qiankun 主应用</h1>
            <p>Counter: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <br />
            <button onClick={loadSubApp} className="btn-primary">加载 pnpm-tool 子应用</button>
            <button onClick={unloadSubApp}>卸载子应用</button>
            <div id="sub-app-container"></div>
        </div>
    );
};

export default App;
