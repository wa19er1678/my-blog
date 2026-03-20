import React, { useState, useEffect } from 'react';
import { postsAPI } from '../api/posts';
import PostCard from '../components/PostCard';

const Home = () => {
    const [posts, setPosts] = useState([]);
    const [pagination, setPagination] = useState({});
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const [selectedTag, setSelectedTag] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const loadPosts = async () => {
        try {
            setLoading(true);
            const data = await postsAPI.getAll(page, 10, search, selectedTag);
            setPosts(data.posts);
            setPagination(data.pagination);
            setError(null);
        } catch (err) {
            setError('Ошибка загрузки постов: ' + (err.response?.data?.error || err.message));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadPosts();
    }, [page, selectedTag]);

    const handleSearch = (e) => {
        e.preventDefault();
        setPage(1);
        loadPosts();
    };

    const handleTagClick = (tag) => {
        setSelectedTag(tag === selectedTag ? '' : tag);
        setPage(1);
    };

    const clearTagFilter = () => {
        setSelectedTag('');
        setPage(1);
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>Все посты</h1>

            <form onSubmit={handleSearch} style={styles.searchForm}>
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Поиск постов..."
                    style={styles.searchInput}
                />
                <button type="submit" style={styles.searchButton}>Найти</button>
            </form>

            {selectedTag && (
                <div style={styles.tagFilter}>
                    <span>Фильтр по тегу: <strong>#{selectedTag}</strong></span>
                    <button onClick={clearTagFilter} style={styles.clearButton}>✕ Снять фильтр</button>
                </div>
            )}

            {loading && <p>Загрузка...</p>}
            {error && <p style={styles.error}>{error}</p>}

            <div style={styles.posts}>
                {posts.length === 0 && !loading && (
                    <p>Постов пока нет</p>
                )}
                {posts.map(post => (
                    <PostCard key={post.id} post={post} onTagClick={handleTagClick} />
                ))}
            </div>

            <div style={styles.pagination}>
                <button
                    onClick={() => setPage(p => p - 1)}
                    disabled={!pagination.hasPrev}
                    style={styles.button}
                >
                    ← Назад
                </button>
                <span>Страница {pagination.page} из {pagination.totalPages || 1}</span>
                <button
                    onClick={() => setPage(p => p + 1)}
                    disabled={!pagination.hasNext}
                    style={styles.button}
                >
                    Вперёд →
                </button>
            </div>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '800px',
        margin: '0 auto',
        padding: '2rem 1rem'
    },
    title: {
        marginBottom: '1.5rem'
    },
    searchForm: {
        display: 'flex',
        gap: '0.5rem',
        marginBottom: '1.5rem'
    },
    searchInput: {
        flex: 1,
        padding: '0.5rem',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontSize: '1rem'
    },
    searchButton: {
        padding: '0.5rem 1rem',
        backgroundColor: '#007bff',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
    },
    tagFilter: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#e7f3ff',
        padding: '0.75rem 1rem',
        borderRadius: '4px',
        marginBottom: '1rem'
    },
    clearButton: {
        backgroundColor: '#dc3545',
        color: '#fff',
        border: 'none',
        padding: '0.25rem 0.75rem',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '0.9rem'
    },
    posts: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
    },
    error: {
        color: '#dc3545',
        backgroundColor: '#f8d7da',
        padding: '1rem',
        borderRadius: '4px'
    },
    pagination: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '1rem',
        marginTop: '2rem'
    },
    button: {
        padding: '0.5rem 1rem',
        backgroundColor: '#007bff',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
    }
};

export default Home;
