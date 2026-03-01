import { useEffect, useRef, useState, useCallback } from "react";
import { fetchTasks } from "../api/taskService";

export const useTasks = () => {
    const [tasks, setTasks] = useState([]);
    const lastDateRef = useRef(null);

    const loadTasks = useCallback(async () => {
        const newTasks = await fetchTasks(lastDateRef.current);

        if (newTasks.length > 0) {
            lastDateRef.current = newTasks[newTasks.length - 1].createdAt;

            setTasks((prev) => [...prev, ...newTasks]);
        }
    }, []);

    useEffect(() => {
        loadTasks();
        const interval = setInterval(loadTasks, 5000);

        return () => clearInterval(interval);
    }, [loadTasks]);

    return { tasks };
};