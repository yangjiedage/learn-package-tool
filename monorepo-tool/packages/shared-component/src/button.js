import React from 'react';

const Button = ({ type, children, onClick }) => {
    return (
        <button style={{
            padding: '10px 20px',
            borderRadius: '5px',
            border: 'none',
            cursor: 'pointer',
            backgroundColor: type === 'primary' ? '#007bff' : '#dc3545',
            color: type === 'primary' ? '#fff' : '#fff',
        }} onClick={onClick}>
            {children}
        </button>
    );
};
export default Button;
