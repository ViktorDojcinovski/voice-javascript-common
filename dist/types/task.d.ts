type Task = {
    userId: string;
    title: string;
    description?: string;
    dueDate?: Date;
    status?: "To Do" | "In Progress" | "Done";
    priority?: "Low" | "Medium" | "High";
};
export default Task;
