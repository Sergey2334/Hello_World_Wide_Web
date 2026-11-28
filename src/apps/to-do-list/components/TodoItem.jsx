import { useState } from "react";
import { Check, MoreVertical, Pencil, Trash2, GripVertical } from "lucide-react";
import { Reorder, useDragControls } from "framer-motion";

export function TodoItem({
                             task,
                             isMenuOpen,
                             onToggleMenu,
                             onToggleComplete,
                             onEdit,
                             onDelete,
                         }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(task.text);
    const dragControls = useDragControls();

    function handleStartEdit() {
        setEditText(task.text);
        setIsEditing(true);
        onToggleMenu(null);
    }

    function handleSave() {
        if (editText.trim() === "") return;
        onEdit(task.id, editText.trim());
        setIsEditing(false);
    }

    function handleCancel() {
        setEditText(task.text);
        setIsEditing(false);
    }

    return (
        <Reorder.Item
            value={task}
            className="todo-item"
            dragListener={false}
            dragControls={dragControls}
            layout="position"
            transition={{
                type: "spring",
                stiffness: 500,
                damping: 35,
            }}
            whileDrag={{
                scale: 1.02,
                boxShadow: "0 14px 32px rgba(0, 0, 0, 0.55)",
                borderColor: "var(--accent-border)",
                zIndex: 40,
            }}
        >
            {isEditing ? (
                <>
                    <input
                        className="input-field"
                        type="text"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") handleSave();
                            if (e.key === "Escape") cancelEdit();
                        }}
                        autoFocus
                    />
                    <button className="btn-primary" onClick={handleSave}>
                        Save
                    </button>
                    <button className="btn-ghost" onClick={handleCancel}>
                        Cancel
                    </button>
                </>
            ) : (
                <>
                    <div className="todo-left">
                        <span
                            className="todo-drag-handle"
                            onPointerDown={(e) => dragControls.start(e)}
                            aria-label="Drag to reorder"
                        >
                            <GripVertical size={16} />
                        </span>

                        <button
                            className={`todo-check-btn ${task.completed ? "completed" : ""}`}
                            onClick={() => onToggleComplete(task.id)}
                            aria-label="Toggle Complete"
                        >
                            <Check size={15} strokeWidth={2.5} />
                        </button>

                        <span className={`todo-text ${task.completed ? "completed" : ""}`}>
                            {task.text}
                        </span>
                    </div>

                    <button
                        className={`todo-dots-btn ${isMenuOpen ? "active" : ""}`}
                        onClick={(e) => {
                            e.stopPropagation();
                            onToggleMenu(isMenuOpen ? null : task.id);
                        }}
                        aria-label="Task options"
                    >
                        <MoreVertical size={18} />
                    </button>

                    {isMenuOpen && (
                        <div
                            className="todo-popover"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                className="todo-popover-item"
                                onClick={handleStartEdit}
                            >
                                <Pencil size={15} />
                                <span>Edit</span>
                            </button>
                            <button
                                className="todo-popover-item danger"
                                onClick={() => onDelete(task.id)}
                            >
                                <Trash2 size={15} />
                                <span>Delete</span>
                            </button>
                        </div>
                    )}
                </>
            )}
        </Reorder.Item>
    );
}