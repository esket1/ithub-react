import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useTodoStore } from './store/useTodoStore';
import { useFetchTasks } from './hooks/useFetchTasks';
import s from './App.module.css';

function TodoItem({ task }) {
  const { toggleTask, deleteTask } = useTodoStore();
  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, x: -50 }}
      className={s.todoItem}
    >
      <div className={s.itemContent}>
        <input
          type="checkbox"
          checked={task.status}
          onChange={() => toggleTask(task.id, task.status)}
          className={s.checkbox}
        />
        <span className={`${s.taskText} ${task.status ? s.completed : ''}`}>
          {task.name}
        </span>
      </div>
      <button onClick={() => deleteTask(task.id)} className={s.deleteBtn}>Удалить</button>
    </motion.li>
  );
}

function TodoForm() {
  const [val, setVal] = useState('');
  const addTask = useTodoStore(state => state.addTask);
  const hSubmit = (e) => {
    e.preventDefault();
    if (!val.trim()) return;
    addTask(val);
    setVal('');
  };
  return (
    <form onSubmit={hSubmit} className={s.form}>
      <input value={val} onChange={e => setVal(e.target.value)} className={s.input} placeholder="Новое задание..." />
      <button type="submit" className={s.addBtn}>Добавить</button>
    </form>
  );
}

function TodoList() {
  useFetchTasks();
  const { tasks, isLoading } = useTodoStore();
  if (isLoading) return <div className={s.container} style={{ textAlign: 'center' }}>Секунду, загружаем...</div>;

  return (
    <div className={s.card}>
      <div className={s.header}><h1>Задачи</h1></div>
      <div className={s.container}>
        <TodoForm />
        <ul className={s.list}>
          <AnimatePresence mode="popLayout">
            {tasks.map(t => <TodoItem key={t.id} task={t} />)}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className={s.wrapper}>
      <nav className={s.nav}>
        <Link to="/">Список дел</Link>
        <Link to="/about">Инфо</Link>
      </nav>
      <Routes>
        <Route path="/" element={<TodoList />} />
        <Route path="/about" element={
          <div className={s.card} style={{ padding: '40px', textAlign: 'center' }}>
            <h2>Task App</h2>
            <p>Baikov Daniil, ITHub</p>
          </div>
        } />
      </Routes>
    </div>
  );
}