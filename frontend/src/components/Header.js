import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || 'null');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <header style={styles.header}>
            <div style={styles.container}>
                <Link to="/" style={styles.logo}>My Blog</Link>
                <nav style={styles.nav}>
                    <Link to="/" style={styles.link}>Посты</Link>
                    {user ? (
                        <>
                            <Link to="/create-post" style={styles.link}>Создать пост</Link>
                            <span style={styles.username}>Привет, {user.username}!</span>
                            <button onClick={handleLogout} style={styles.button}>
                                Выйти
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" style={styles.link}>Войти</Link>
                            <Link to="/register" style={styles.link}>Регистрация</Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
};

const styles = {
    header: {
        backgroundColor: '#333',
        color: '#fff',
        padding: '1rem 0'
    },
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    logo: {
        color: '#fff',
        textDecoration: 'none',
        fontSize: '1.5rem',
        fontWeight: 'bold'
    },
    nav: {
        display: 'flex',
        gap: '1rem',
        alignItems: 'center'
    },
    link: {
        color: '#fff',
        textDecoration: 'none'
    },
    username: {
        color: '#ccc'
    },
    button: {
        backgroundColor: '#ff4444',
        color: '#fff',
        border: 'none',
        padding: '0.5rem 1rem',
        borderRadius: '4px',
        cursor: 'pointer'
    }
};

export default Header;
