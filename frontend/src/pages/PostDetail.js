import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { postsAPI } from '../api/posts';
import { commentsAPI } from '../api/comments';
import Comment from '../components/Comment';

const PostDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const user = JSON.parse(localStorage.getItem('user') || 'null');

    const loadPost = async () => {
        try {
            const data = await postsAPI.getById(id);
            setPost(data.post);
        } catch (err) {
            setError('Пост не найден');
        } finally {
            setLoading(false);
        }
    };

    const loadComments = async () => {
        try {
            const data = await commentsAPI.getByPostId(id);
            setComments(data.comments);
        } catch (err) {
            console.error('Ошибка загрузки комментариев:', err);
        }
    };

    useEffect(() => {
        loadPost();
        loadComments();
    }, [id]);

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        try {
            await commentsAPI.create(id, newComment);
            setNewComment('');
            loadComments();
            loadPost();
        } catch (err) {
            alert('Ошибка добавления комментария: ' + (err.response?.data?.error || err.message));
        }
    };

    const handleDeletePost = async () => {
        if (!window.confirm('Удалить этот пост?')) return;

        try {
            await postsAPI.delete(id);
            navigate('/');
        } catch (err) {
            alert('Ошибка удаления поста: ' + (err.response?.data?.error || err.message));
        }
    };

    const handleLike = async () => {
        if (!user) {
            alert('Войдите, чтобы лайкнуть');
            return;
        }

        try {
            await postsAPI.addLike(id);
            loadPost();
        } catch (err) {
            alert('Ошибка: ' + (err.response?.data?.error || err.message));
        }
    };

    const handleUnlike = async () => {
        if (!user) return;

        try {
            await postsAPI.removeLike(id);
            loadPost();
        } catch (err) {
            alert('Ошибка: ' + (err.response?.data?.error || err.message));
        }
    };

    if (loading) return <p>Загрузка...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;
    if (!post) return <p>Пост не найден</p>;

    const isAuthor = user && user.id === post.user_id;

    return (
        <div style={styles.container}>
            <article style={styles.post}>
                <h1 style={styles.title}>{post.title}</h1>
                <div style={styles.meta}>
                    <span>Автор: {post.author}</span>
                    <span>👍 {post.likes_count}</span>
                    <span>💬 {post.comments_count}</span>
                    <span>{new Date(post.created_at).toLocaleDateString('ru-RU')}</span>
                </div>
                {post.tags && post.tags.length > 0 && (
                    <div style={styles.tags}>
                        {post.tags.map((tag, index) => (
                            <span key={index} style={styles.tag}>#{tag}</span>
                        ))}
                    </div>
                )}
                <p style={styles.content}>{post.content}</p>
                
                <div style={styles.actions}>
                    {user ? (
                        <>
                            <button onClick={handleLike} style={styles.likeButton}>
                                👍 Лайк
                            </button>
                            <button onClick={handleUnlike} style={styles.unlikeButton}>
                                👎 Удалить лайк
                            </button>
                        </>
                    ) : (
                        <span style={styles.hint}>Войдите, чтобы лайкнуть</span>
                    )}
                    {isAuthor && (
                        <>
                            <button onClick={() => navigate(`/edit-post/${id}`)} style={styles.editButton}>
                                Редактировать
                            </button>
                            <button onClick={handleDeletePost} style={styles.deleteButton}>
                                Удалить пост
                            </button>
                        </>
                    )}
                </div>
            </article>

            <section style={styles.comments}>
                <h2>Комментарии ({comments.length})</h2>
                
                {user && (
                    <form onSubmit={handleAddComment} style={styles.commentForm}>
                        <textarea
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Добавить комментарий..."
                            style={styles.textarea}
                        />
                        <button type="submit" style={styles.submitButton}>
                            Отправить
                        </button>
                    </form>
                )}

                <div style={styles.commentsList}>
                    {comments.map(comment => (
                        <Comment
                            key={comment.id}
                            comment={comment}
                            postId={id}
                            onDelete={() => {
                                setComments(comments.filter(c => c.id !== comment.id));
                                loadPost();
                            }}
                            isAuthor={user && user.id === comment.user_id}
                        />
                    ))}
                </div>
            </section>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '800px',
        margin: '0 auto',
        padding: '2rem 1rem'
    },
    post: {
        backgroundColor: '#fff',
        borderRadius: '8px',
        padding: '2rem',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    title: {
        margin: '0 0 1rem 0'
    },
    meta: {
        display: 'flex',
        gap: '1rem',
        color: '#666',
        marginBottom: '1rem'
    },
    tags: {
        display: 'flex',
        gap: '0.5rem',
        marginBottom: '1rem',
        flexWrap: 'wrap'
    },
    tag: {
        backgroundColor: '#e0e0e0',
        padding: '0.25rem 0.5rem',
        borderRadius: '4px',
        fontSize: '0.85rem'
    },
    content: {
        lineHeight: '1.8',
        whiteSpace: 'pre-wrap'
    },
    actions: {
        display: 'flex',
        gap: '0.5rem',
        marginTop: '1.5rem',
        alignItems: 'center'
    },
    likeButton: {
        backgroundColor: '#28a745',
        color: '#fff',
        border: 'none',
        padding: '0.5rem 1rem',
        borderRadius: '4px',
        cursor: 'pointer'
    },
    unlikeButton: {
        backgroundColor: '#6c757d',
        color: '#fff',
        border: 'none',
        padding: '0.5rem 1rem',
        borderRadius: '4px',
        cursor: 'pointer'
    },
    editButton: {
        backgroundColor: '#ffc107',
        color: '#000',
        border: 'none',
        padding: '0.5rem 1rem',
        borderRadius: '4px',
        cursor: 'pointer'
    },
    deleteButton: {
        backgroundColor: '#dc3545',
        color: '#fff',
        border: 'none',
        padding: '0.5rem 1rem',
        borderRadius: '4px',
        cursor: 'pointer'
    },
    hint: {
        color: '#666'
    },
    comments: {
        marginTop: '2rem'
    },
    commentForm: {
        marginBottom: '1.5rem'
    },
    textarea: {
        width: '100%',
        minHeight: '100px',
        padding: '0.75rem',
        border: '1px solid #ddd',
        borderRadius: '4px',
        resize: 'vertical',
        marginBottom: '0.5rem'
    },
    submitButton: {
        backgroundColor: '#007bff',
        color: '#fff',
        border: 'none',
        padding: '0.5rem 1.5rem',
        borderRadius: '4px',
        cursor: 'pointer'
    },
    commentsList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
    }
};

export default PostDetail;
