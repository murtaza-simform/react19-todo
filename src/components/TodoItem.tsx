import type { Todo } from "../types/todo";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
}

// 🧩 With React Compiler, no need for React.memo!
export function TodoItem({ todo, onToggle, onRemove }: TodoItemProps) {
  console.log("🟢 TodoItem rendered:", todo.text);

  return (
    <li
      className="flex justify-between items-center p-2 border-b"
      onClick={() => onToggle(todo.id)}
    >
      <span className={todo.completed ? "line-through" : ""}>{todo.text}</span>
      <button
        className="text-red-500"
        onClick={(e) => {
          e.stopPropagation();
          onRemove(todo.id);
        }}
      >
        ✕
      </button>
    </li>
  );
}
