interface TaskListProps {
  tasks: string[];
  onDelete: (index: number) => void;
}

export default function TaskList({ tasks, onDelete }: TaskListProps) {
  return (
    <ul>
      {tasks.map((task, index) => (
        <li key={index}>
          {task}{" "}
          <button
            onClick={() => onDelete(index)}
            style={{ marginLeft: "10px" }}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
