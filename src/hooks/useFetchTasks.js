import { useEffect, useCallback } from 'react';
import { useTodoStore } from '../store/useTodoStore';

export const useFetchTasks = () => {
    const fetchTasks = useTodoStore((state) => state.fetchTasks);

    const loadData = useCallback(() => {
        fetchTasks();
    }, [fetchTasks]);

    useEffect(() => {
        loadData();
    }, [loadData]);
};