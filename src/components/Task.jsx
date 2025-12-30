import styles from './Task.module.css';
import { FiTrash2 } from 'react-icons/fi';
import { useState } from 'react';
import { createPortal } from 'react-dom'; 

function Task({ task, onDelete , onMove }) {
    const [showConfirm, setShowConfirm] = useState(false);

    // This is the modal content
    const modalContent = (
        <div className={styles.confirmOverlay}>
            <div className={styles.confirmModalContent}> 
                <h3 className={styles.formTitle}>Delete Task?</h3>
                <p className={styles.confirmText}>
                    Are you sure you want to delete <strong>"{task.title}"</strong>? 
                    This action cannot be undone.
                </p>
                <div className={styles.confirmButtons}>
                    <button
                        className={styles.deleteConfirmBtn}
                        onClick={() => { onDelete(task.id); setShowConfirm(false); }}>
                        Delete
                    </button>
                    <button
                        className={styles.closeBtn}
                        onClick={() => setShowConfirm(false)}>
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <div className={styles.card}>
            <span className={styles.taskText}>{task.title}</span>
            <button className={styles.deleteBtn} onClick={() => setShowConfirm(true)}>
                <FiTrash2 />
            </button>
            <button onClick={() => onMove(task.id)}>move</button>

            {/* 2. Render the portal only if showConfirm is true */}
            {showConfirm && createPortal(modalContent, document.body)}
        </div>
    );
}

export default Task;