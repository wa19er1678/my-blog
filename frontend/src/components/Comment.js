import React, { useState } from 'react';
import { commentsAPI } from '../api/comments';

const Comment = ({ comment, postId, onDelete, isAuthor }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editContent, setEditContent] = useState(comment.content);

    const handleUpdate = async () => {
        try {
            await commentsAPI.update(postId, comment.id, editContent);
            setIsEditing(false);
            window.location.reload();
        } catch (error) {
            alert('Ошибка обновления комментария: ' + (error.response?.data?.error || error.message));
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('Удалить комментарий?')) return;
        
        try {
            await commentsAPI.delete(postId, comment.id);
            onDelete(comment.id);
        } catch (error) {
            alert('Ошибка удаления комментария: ' + (error.response?.data?.error || error.message));
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <span style={styles.author}>{comment.author || comment.username}</span>
                <span style={styles.date}>
                    {new Date(comment.created_at).toLocaleDateString('ru-RU')}
                </span>
            </div>
            {isEditing ? (
                <div>
                    <textarea
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        style={styles.textarea}
                    />
                    <div style={styles.actions}>
                        <button onClick={handleUpdate} style={styles.saveButton}>
                            Сохранить
                        </button>
                        <button onClick={() => setIsEditing(false)} style={styles.cancelButton}>
                            Отмена
                        </button>
                    </div>
                </div>
            ) : (
                <p style={styles.content}>{comment.content}</p>
            )}
            {isAuthor && (
                <div style={styles.actions}>
                    <button onClick={() => setIsEditing(true)} style={styles.editButton}>
                        Редактировать
                    </button>
                    <button onClick={handleDelete} style={styles.deleteButton}>
                        Удалить
                    </button>
                </div>
            )}
        </div>
    );
};

const styles = {
    container: {
        backgroundColor: '#f5f5f5',
        borderRadius: '8px',
        padding: '1rem',
        marginBottom: '1rem'
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: '0.5rem'
    },
    author: {
        fontWeight: 'bold'
    },
    date: {
        color: '#666',
        fontSize: '0.85rem'
    },
    content: {
        margin: '0.5rem 0',
        lineHeight: '1.5'
    },
    textarea: {
        width: '100%',
        minHeight: '80px',
        padding: '0.5rem',
        border: '1px solid #ddd',
        borderRadius: '4px',
        resize: 'vertical'
    },
    actions: {
        display: 'flex',
        gap: '0.5rem',
        marginTop: '0.5rem'
    },
    editButton: {
        backgroundColor: '#ffc107',
        color: '#000',
        border: 'none',
        padding: '0.25rem 0.75rem',
        borderRadius: '4px',
        cursor: 'pointer'
    },
    deleteButton: {
        backgroundColor: '#dc3545',
        color: '#fff',
        border: 'none',
        padding: '0.25rem 0.75rem',
        borderRadius: '4px',
        cursor: 'pointer'
    },
    saveButton: {
        backgroundColor: '#28a745',
        color: '#fff',
        border: 'none',
        padding: '0.25rem 0.75rem',
        borderRadius: '4px',
        cursor: 'pointer'
    },
    cancelButton: {
        backgroundColor: '#6c757d',
        color: '#fff',
        border: 'none',
        padding: '0.25rem 0.75rem',
        borderRadius: '4px',
        cursor: 'pointer'
    }
};

export default Comment;
