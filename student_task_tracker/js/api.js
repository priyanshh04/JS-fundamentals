const API_URL =
    "https://jsonplaceholder.typicode.com/todos?_limit=10";

export const fetchTasks = async () => {

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch tasks");
        }

        const data = await response.json();

        return data;

    } catch (error) {
        console.error("Error:", error.message);
        throw error;
    }
};
