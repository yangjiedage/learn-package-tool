import React, { useEffect, useState } from 'react';
import * as styles from './index.module.css';
import './test.css';

const App = () => {
    const [count, setCount] = useState(0);

    console.log('remote window', window);
    useEffect(() => {
        const container = document.querySelector('.container');
        console.log('container', container);
        if (container) {
            const childEle = document.createElement('div');
            childEle.textContent = 'ZEDHHHH';
            container.appendChild(childEle);
        }
        // 获取主应用注入的变量
        console.log("主应用传来的数据:", window.$wujie?.props);
    }, []);
    return (
        <div className="container">
            <h1>wujie component</h1>
            <p>这是子应用</p>
            <h2>ZED</h2>
            <p>Counter: {count}</p>
            <button onClick={() => setCount(count + 1)} className={styles['btn-primary']}>Increment</button>
            <p>当前 Token: {window.$wujie?.props.token}</p>
            <button onClick={() => window.$wujie?.props.jump("/home")}>
                返回主应用首页
            </button>
        </div>
    );
};

export default App;
