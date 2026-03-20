import React from 'react';
import { Link } from 'react-router-dom';

const PostCard = ({ post, onTagClick }) => {
    const handleTagClick = (e, tag) => {
        e.preventDefault();
        if (onTagClick) {
            onTagClick(tag);
        }
    };

    return (
        <article style={styles.card}>
            <h2 style={styles.title}>
                <Link to={`/post/${post.id}`} style={styles.link}>
                    {post.title}
                </Link>
            </h2>
            <div style={styles.meta}>
                <span>Автор: {post.author}</span>
                <span>👍 {post.likes_count}</span>
                <span>💬 {post.comments_count}</span>
            </div>
            <p style={styles.content}>{post.content}</p>
            {post.tags && post.tags.length > 0 && (
                <div style={styles.tags}>
                    {post.tags.map((tag, index) => (
                        <span
                            key={index}
                            style={styles.tag}
                            onClick={(e) => handleTagClick(e, tag)}
                            title="Нажмите для фильтрации"
                        >
                            #{tag}
                        </span>
                    ))}
                </div>
            )}
            <Link to={`/post/${post.id}`} style={styles.readMore}>
                Читать далее →
            </Link>
        </article>
    );
};

const styles = {
    card: {
        backgroundColor: '#fff',
        borderRadius: '8px',
        padding: '1.5rem',
        marginBottom: '1rem',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    title: {
        margin: '0 0 0.5rem 0'
    },
    link: {
        color: '#333',
        textDecoration: 'none'
    },
    meta: {
        display: 'flex',
        gap: '1rem',
        color: '#666',
        fontSize: '0.9rem',
        marginBottom: '1rem'
    },
    content: {
        color: '#444',
        lineHeight: '1.6'
    },
    tags: {
        display: 'flex',
        gap: '0.5rem',
        marginTop: '1rem',
        flexWrap: 'wrap'
    },
    tag: {
        backgroundColor: '#e0e0e0',
        padding: '0.25rem 0.5rem',
        borderRadius: '4px',
        fontSize: '0.85rem'
    },
    readMore: {
        display: 'inline-block',
        marginTop: '1rem',
        color: '#007bff',
        textDecoration: 'none'
    }
};

export default PostCard;
