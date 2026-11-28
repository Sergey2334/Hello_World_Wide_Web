import { useState, useEffect , useRef} from "react";
import { Plus } from "lucide-react";
import { Reorder } from "framer-motion";
import { TodoItem } from "./components/TodoItem";
import "./ToDoList.css";
import { useCelebration } from "../../shared/context/CelebrationContext";
import { getRandomCompletionMessage } from "./config/todoConfig";

const INITIAL_TASKS = [
    { id: crypto.randomUUID(), text: "Dont Fall Asleep", completed: false },
    { id: crypto.randomUUID(), text: "Dont Fall Asleep Again", completed: false },
    { id: crypto.randomUUID(), text: "Wake Up", completed: false },
];

export function DoToList() {
    const [tasks, setTasks] = useState(INITIAL_TASKS);
    const [newTask, setNewTask] = useState("");
    const [openMenuId, setOpenMenuId] = useState(null);

    // Close any open 3-dot menu when clicking outside
    useEffect(() => {
        if (!openMenuId) return;

        function handleClickOutside() {
            setOpenMenuId(null);
        }

        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, [openMenuId]);

    function addTask() {
        if (newTask.trim() === "") return;

        setTasks(prev => [
            ...prev,
            { id: crypto.randomUUID(), text: newTask.trim(), completed: false },
        ]);
        setNewTask("");
    }

    function toggleComplete(id) {
        setTasks(prev =>
            prev.map(task =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    }

    function editTask(id, updatedText) {
        setTasks(prev =>
            prev.map(task =>
                task.id === id ? { ...task, text: updatedText } : task
            )
        );
    }

    function removeTask(id) {
        setTasks(prev => prev.filter(task => task.id !== id));
        setOpenMenuId(null);
    }

    // Derived state for header stats
    const completedCount = tasks.filter(task => task.completed).length;
    const totalCount = tasks.length;
    const progressPercent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

    const { celebrate } = useCelebration();
    const prevCompletedRef = useRef(completedCount);

    useEffect(() => {
        const justFinishedAll =
            totalCount > 0 &&
            completedCount === totalCount &&
            completedCount > prevCompletedRef.current;

        if (justFinishedAll) {
            celebrate(getRandomCompletionMessage());
        }

        prevCompletedRef.current = completedCount;
    }, [completedCount, totalCount, celebrate]);


    const todayLabel = new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
    });

    return (
        <div className="todo-container">
            <header className="todo-header">
                <div className="todo-title-group">
                    <div className="todo-title-row">
                        <h1 className="todo-title">Focus Tasks</h1>
                        <span className="todo-badge">Today</span>
                    </div>
                    <p className="todo-subtitle">{todayLabel}</p>
                </div>

                <div className="todo-stats-pill">
                    {/* Visual edge-to-edge fill */}
                    <div
                        className="todo-progress-fill"
                        style={{ width: `${progressPercent}%` }}
                    />

                    {/* Accessible native progress (visually hidden) */}
                    <progress
                        className="sr-only"
                        value={completedCount}
                        max={totalCount || 1}
                    >
                        {Math.round(progressPercent)}%
                    </progress>

                    <span className="todo-stats-text">
                    <span className="todo-stats-highlight">{completedCount}</span>
                    <span> / {totalCount} done</span>
                    </span>
                </div>

            </header>

            <div className="todo-input-row">
                <input
                    className="input-field"
                    type="text"
                    placeholder="Add Task.."
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addTask()}
                />
                <button className="btn-primary" onClick={addTask}>
                    <Plus size={18} strokeWidth={2.2} />
                    <span>Add</span>
                </button>
            </div>

            <Reorder.Group
                axis="y"
                values={tasks}
                onReorder={setTasks}
                className="todo-list"
            >
                {tasks.map((task) => (
                    <TodoItem
                        key={task.id}
                        task={task}
                        isMenuOpen={openMenuId === task.id}
                        onToggleMenu={setOpenMenuId}
                        onToggleComplete={toggleComplete}
                        onEdit={editTask}
                        onDelete={removeTask}
                    />
                ))}
            </Reorder.Group>
        </div>
    );
}