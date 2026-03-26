import { memo } from 'react';
import { motion } from 'framer-motion';
import { useTodoStore } from '../store/useTodoStore';

const TodoItem = memo(({ task }) => {
    const { toggleTask, deleteTask } = useTodoStore();

    return (
        <motion.li
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.2 }}
            className="group flex items-center justify-between p-4 hover:bg-blue-50/50 transition-colors"
        >
            <div className="flex items-center gap-4">
                <div className="relative flex items-center">
                    <input
                        type="checkbox"
                        checked={task.status}
                        onChange={() => toggleTask(task.id, task.status)}
                        className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer accent-blue-600"
                    />
                </div>
                <span className={`text-lg transition-all duration-300 ${task.status ? 'line-through text-gray-400' : 'text-gray-700 font-medium'
                    }`}>
                    {task.name}
                </span>
            </div>

            <button
                onClick={() => deleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                title="Удалить"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="Status19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
            </button>
        </motion.li>
    );
});

TodoItem.displayName = 'TodoItem';
export default TodoItem;