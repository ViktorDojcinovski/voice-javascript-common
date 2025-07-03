type Task = {
    userId: string;
    title: string;
    dueDate: Date;
    status: "To Do" | "In Progress" | "Done";
    description?: string;
    priority?: "Low" | "Medium" | "High";
};
export default Task;
