import React, { useState, useEffect } from 'react';
import * as styles from './index.module.css';
import './test.css';

const App = () => {
    const [count, setCount] = useState(0);
    console.log('window', window);

    useEffect(() => {
        const container = document.querySelector('.container');
        if (container) {
            const childEle = document.createElement('div');
            childEle.textContent = 'ZEDHHHH';
            container.appendChild(childEle);
        }
    }, []);
    return (
        <div className="container">
            <h1>wujie Hello World from React!</h1>
            <p>Try editing this text to see HMR in action.</p>
            <h2>ZED</h2>
            <p>Counter: {count}</p>
            <button onClick={() => setCount(count + 1)} className={styles['btn-primary']}>Increment</button>
        </div>
    );
};

export default App;
