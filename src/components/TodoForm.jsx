import { useState } from 'react';
import { useTodoStore } from '../store/useTodoStore';

export default function TodoForm() {
    const [value, setValue] = useState('');
    const addTask = useTodoStore((state) => state.addTask);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!value.trim()) return;
        addTask(value);
        setValue('');
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-3 mb-8">
            <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Добавить новую задачу..."
                className="flex-1 px-4 py-3 bg-gray-100 border-transparent focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 rounded-xl transition-all outline-none text-gray-700"
            />
            <button
                type="submit"
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-200 active:scale-95 transition-all"
            >
                +
            </button>
        </form>
    );
}