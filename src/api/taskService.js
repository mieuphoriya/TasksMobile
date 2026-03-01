const BASE_URL = "http://localhost:5000/api";

export const fetchTasks = async (after) => {
    const url = after
        ? `${BASE_URL}/tasks?after=${after}`
        : `${BASE_URL}/tasks`;

    const res = await fetch(url);
    return res.json();
};

export const simulateTasks = async () => {
    await fetch(`${BASE_URL}/simulate`, { method: "POST" });
};