import { useTodos } from './hooks/useTodos';
import { TodoList } from './components/TodoList';
import { useState } from 'react';

export default function App() {
  const { todos, text, setText, addTodo, toggleTodo, removeTodo } = useTodos();
  const [counter, setCounter] = useState(0); // counter state

  const handleInc1 = () => {
    setCounter(prev => {
      const next = prev + 1;
      console.log('[counter] increment +1:', { prev, next });
      return next;
    });
  };

  const handleInc2 = () => {
    setCounter(prev => {
      const next = prev + 2;
      console.log('[counter] increment +2:', { prev, next });
      return next;
    });
  };

  const handleReset = () => {
    setCounter(prev => {
      const next = 0;
      console.log('[counter] reset:', { prev, next });
      return next;
    });
  };

  return (
    <div className="p-6 max-w-md mx-auto mt-3">
      <h1 className="text-2xl font-bold mb-4">React 19 Compiler Todo</h1>

      <div className="flex gap-2 mb-3">
        <div className='pt-1'>
          ({counter})
        </div>
        <button
          className="bg-gray-200 px-2 py-1 rounded"
          onClick={handleInc1}
        >
          +1
        </button>
        <button
          className="bg-gray-200 px-2 py-1 rounded"
          onClick={handleInc2}
        >
          +2
        </button>
        <button
          className="bg-red-200 px-2 py-1 rounded"
          onClick={handleReset}
        >
          Reset
        </button>
      </div>

      <div className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="border p-2 flex-1 rounded"
          placeholder="Add new todo..."
        />
        <button onClick={addTodo} className="bg-blue-500 text-white px-4 py-2 rounded">
          Add
        </button>
      </div>

      <TodoList todos={todos} onToggle={toggleTodo} onRemove={removeTodo} />
    </div>
  );
}
