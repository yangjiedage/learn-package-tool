import React, { useState } from 'react';
import WujieReact from 'wujie-react';
import * as styles from './index.module.css';
import './test.css';

const App = () => {
    const [count, setCount] = useState(0);
    const [showSubApp, setShowSubApp] = useState(false);

    console.log('host window', window);
    const props = {
        jump: (path) => {
        navigate(path);
        },
        token: "heavy-metal-token-123"
    };
    return (
        <div className="container">
            <h1>wujie Hello World from React!</h1>
            <p>这是主应用</p>
            <h2>ZED</h2>
            <p>Counter: {count}</p>
            <button onClick={() => setCount(count + 1)} className={styles['btn-primary']}>Increment</button>
            <div style={{ marginTop: '20px' }}>
                <button onClick={() => setShowSubApp(!showSubApp)} style={{ marginRight: '10px' }}>
                    {showSubApp ? '隐藏子应用' : '显示子应用'}
                </button>
            </div>
            <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '10px', height: '400px' }}>
                    <WujieReact
                        width="100%"
                        height="100%"
                        name="wujie-component"
                        url="http://localhost:3002"
                        sync={true} // 开启路由同步，子应用路径会同步到主应用 URL
                        props={props} // 传递给子应用的参数
                        alive={true} // 开启保活模式！切走再切回来不会重新渲染
                    />
                </div>
        </div>
    );
};

export default App;
