import { useMemo, useState } from 'react';
import { CheckCircle2, ListTodo } from 'lucide-react';
import TodoInput from '@/components/TodoInput';
import TodoItem from '@/components/TodoItem';
import TodoFilters from '@/components/TodoFilters';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { uid } from '@/lib/utils';
import type { Todo, Filter } from '@/types';

export default function HomePage() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos.v1', []);
  const [filter, setFilter] = useState<Filter>('all');

  const addTodo = (title: string) => {
    const next: Todo = {
      id: uid(),
      title,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos([next, ...todos]);
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const editTodo = (id: string, title: string) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, title } : t)));
  };

  const clearCompleted = () => {
    setTodos(todos.filter((t) => !t.completed));
  };

  const filtered = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed);
    if (filter === 'completed') return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  const remaining = todos.filter((t) => !t.completed).length;
  const hasCompleted = todos.some((t) => t.completed);

  return (
    <div className="min-h-full bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <header className="mb-8 text-center">
          <div className="inline-flex items-center justify-center gap-2 mb-3">
            <ListTodo className="w-8 h-8 text-brand" />
            <h1 className="text-4xl font-bold tracking-tight text-slate-900">My Todos</h1>
          </div>
          <p className="text-slate-600">Stay organized. Get things done.</p>
        </header>

        <div className="mb-6">
          <TodoInput onAdd={addTodo} />
        </div>

        {todos.length > 0 && (
          <div className="mb-4">
            <TodoFilters
              filter={filter}
              onChange={setFilter}
              remaining={remaining}
              onClearCompleted={clearCompleted}
              hasCompleted={hasCompleted}
            />
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="text-center py-16 px-6 bg-white border border-dashed border-slate-200 rounded-2xl">
            <CheckCircle2 className="w-12 h-12 mx-auto text-slate-300 mb-3" />
            <p className="text-slate-500">
              {todos.length === 0
                ? 'No todos yet. Add one above to get started!'
                : filter === 'active'
                ? 'Nothing active — great work!'
                : 'No completed tasks yet.'}
            </p>
          </div>
        ) : (
          <ul className="space-y-2">
            {filtered.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))}
          </ul>
        )}

        <footer className="mt-10 text-center text-xs text-slate-400">
          Double-click a todo to edit it. Data is saved in your browser.
        </footer>
      </div>
    </div>
  );
}
