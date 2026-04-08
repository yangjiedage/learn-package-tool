import React, { useState, Suspense } from 'react';

const LoginForm = React.lazy(() => import('login/LoginForm'));

const App = () => {
    const [count, setCount] = useState(0);

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <h1>MF Hello World from React!</h1>
            <p>Try editing this text to see HMR in action.</p>
            <p>Counter: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            
            <div style={{ marginTop: '40px' }}>
                <h2>Login Form (Remote Module)</h2>
                <Suspense fallback={<p>Loading login form...</p>}>
                    <LoginForm />
                </Suspense>
            </div>
        </div>
    );
};

export default App;
