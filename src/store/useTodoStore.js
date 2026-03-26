import { create } from 'zustand';

const API_URL = 'https://69c504b28a5b6e2dec2b9d21.mockapi.io/task';

export const useTodoStore = create((set, get) => ({
    tasks: [],
    isLoading: false,
    error: null,

    fetchTasks: async () => {
        set({ isLoading: true });
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            const sorted = data.sort((a, b) => a.status - b.status);
            set({ tasks: sorted, error: null });
        } catch (err) {
            set({ error: "Ошибка загрузки" });
        } finally {
            set({ isLoading: false });
        }
    },

    addTask: async (name) => {
        const tempId = Date.now().toString();
        const newTask = { name, status: false, id: tempId };

        set({ tasks: [newTask, ...get().tasks] });

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, status: false }),
            });
            const savedTask = await response.json();
            set({ tasks: get().tasks.map(t => t.id === tempId ? savedTask : t) });
        } catch (err) {
            set({ error: "Не удалось сохранить" });
        }
    },

    toggleTask: async (id, currentStatus) => {
        const newStatus = !currentStatus;
        const updatedTasks = get().tasks.map(t =>
            t.id === id ? { ...t, status: newStatus } : t
        );

        const sorted = updatedTasks.sort((a, b) => a.status - b.status);
        set({ tasks: sorted });

        try {
            await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus }),
            });
        } catch (err) {
            set({ error: "Ошибка обновления" });
        }
    },

    deleteTask: async (id) => {
        set({ tasks: get().tasks.filter(t => t.id !== id) });
        try {
            await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        } catch (err) {
            set({ error: "Ошибка удаления" });
        }
    },
}));