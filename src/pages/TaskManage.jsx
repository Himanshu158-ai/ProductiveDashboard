import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";


const Todo = () => {
    let navigate = useNavigate();
    const [task, setTask] = useState("");

    const [todos, setTodos] = useState(() => {
        const saved = localStorage.getItem("todos");
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    const addTodo = () => {
        if (!task.trim()) return;

        setTodos([
            ...todos,
            { id: Date.now(), text: task, completed: false }
        ]);

        setTask("");
    };

    const toggleComplete = (id) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id
                    ? { ...todo, completed: !todo.completed }
                    : todo
            )
        );
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };

    return (
        <div className="min-h-screen w-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 text-white flex items-center justify-center px-4">
            <div className="bg-slate-900/80 backdrop-blur-xl p-6 rounded-2xl w-full max-w-md shadow-2xl border border-slate-800">

                <button
                    onClick={() => navigate(-1)}
                    className="mb-3 inline-flex items-center gap-2 text-slate-400 hover:text-white transition"
                >
                    ← Back
                </button>

                {/* Header */}
                <h1 className="text-3xl font-bold mb-6 text-center bg-linear-to-r from-sky-400 to-cyan-400 text-transparent bg-clip-text">
                    To-do List
                </h1>

                {/* Input */}
                <div className="flex gap-2 mb-5">
                    <input
                        value={task}
                        onChange={(e) => setTask(e.target.value)}
                        placeholder="What needs to be done?"
                        className="flex-1 px-3 py-2 rounded-lg bg-slate-800/80 border border-slate-700 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none transition"
                    />
                    <button
                        onClick={addTodo}
                        className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-600 active:scale-95 transition"
                    >
                        Add
                    </button>
                </div>

                {/* Todo List */}
                <ul className="space-y-2 max-h-80 overflow-y-auto pr-1">
                    {todos.map((todo) => (
                        <li
                            key={todo.id}
                            className={`group flex items-center justify-between px-3 py-2 rounded-lg transition
              ${todo.completed
                                    ? "bg-green-500/10"
                                    : "bg-slate-800 hover:bg-slate-700"
                                }
            `}
                        >
                            <span
                                onClick={() => toggleComplete(todo.id)}
                                className={`cursor-pointer flex-1 select-none ${todo.completed
                                        ? "line-through text-green-400"
                                        : "text-slate-100"
                                    }`}
                            >
                                {todo.text}
                            </span>

                            <button
                                onClick={() => deleteTodo(todo.id)}
                                className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-500 transition ml-3"
                            >
                                ✕
                            </button>
                        </li>
                    ))}
                </ul>

                {todos.length === 0 && (
                    <p className="text-center text-slate-400 mt-6">
                        No tasks yet 👀
                    </p>
                )}
            </div>
        </div>
    );

};

export default Todo;
