import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { postsAPI } from '../api/posts';

const EditPost = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [tags, setTags] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        loadPost();
    }, [id]);

    const loadPost = async () => {
        try {
            const data = await postsAPI.getById(id);
            setTitle(data.post.title);
            setContent(data.post.content);
            setTags(data.post.tags ? data.post.tags.join(', ') : '');
            setLoading(false);
        } catch (err) {
            setError('Пост не найден или у вас нет прав на редактирование');
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim() || !content.trim()) {
            setError('Заголовок и содержимое обязательны');
            return;
        }

        setSaving(true);
        setError(null);

        try {
            const tagsArray = tags.split(',').map(t => t.trim()).filter(t => t);
            await postsAPI.update(id, title, content, tagsArray);
            navigate(`/post/${id}`);
        } catch (err) {
            setError('Ошибка обновления поста: ' + (err.response?.data?.error || err.message));
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <p>Загрузка...</p>;
    if (error && !saving) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div style={styles.container}>
            <h1>Редактировать пост</h1>

            <form onSubmit={handleSubmit} style={styles.form}>
                {error && <p style={styles.error}>{error}</p>}

                <div style={styles.formGroup}>
                    <label style={styles.label}>Заголовок</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        style={styles.input}
                        placeholder="Введите заголовок"
                    />
                </div>

                <div style={styles.formGroup}>
                    <label style={styles.label}>Содержимое</label>
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        style={styles.textarea}
                        placeholder="Напишите что-нибудь..."
                        rows="10"
                    />
                </div>

                <div style={styles.formGroup}>
                    <label style={styles.label}>Теги (через запятую)</label>
                    <input
                        type="text"
                        value={tags}
                        onChange={(e) => setTags(e.target.value)}
                        style={styles.input}
                        placeholder="javascript, react, nodejs"
                    />
                </div>

                <div style={styles.actions}>
                    <button
                        type="submit"
                        disabled={saving}
                        style={styles.submitButton}
                    >
                        {saving ? 'Сохранение...' : 'Сохранить'}
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate(`/post/${id}`)}
                        style={styles.cancelButton}
                    >
                        Отмена
                    </button>
                </div>
            </form>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '800px',
        margin: '0 auto',
        padding: '2rem 1rem'
    },
    form: {
        backgroundColor: '#fff',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    formGroup: {
        marginBottom: '1.5rem'
    },
    label: {
        display: 'block',
        marginBottom: '0.5rem',
        fontWeight: 'bold'
    },
    input: {
        width: '100%',
        padding: '0.75rem',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontSize: '1rem',
        boxSizing: 'border-box'
    },
    textarea: {
        width: '100%',
        padding: '0.75rem',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontSize: '1rem',
        resize: 'vertical',
        boxSizing: 'border-box'
    },
    actions: {
        display: 'flex',
        gap: '0.5rem'
    },
    submitButton: {
        backgroundColor: '#28a745',
        color: '#fff',
        border: 'none',
        padding: '0.75rem 2rem',
        borderRadius: '4px',
        fontSize: '1rem',
        cursor: 'pointer'
    },
    cancelButton: {
        backgroundColor: '#6c757d',
        color: '#fff',
        border: 'none',
        padding: '0.75rem 2rem',
        borderRadius: '4px',
        fontSize: '1rem',
        cursor: 'pointer'
    },
    error: {
        color: '#dc3545',
        backgroundColor: '#f8d7da',
        padding: '1rem',
        borderRadius: '4px',
        marginBottom: '1rem'
    }
};

export default EditPost;
