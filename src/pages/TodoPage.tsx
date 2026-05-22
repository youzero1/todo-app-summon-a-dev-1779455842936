import { useTodos } from '@/hooks/useTodos';
import Header from '@/components/Header';
import AddTodoForm from '@/components/AddTodoForm';
import FilterBar from '@/components/FilterBar';
import TodoList from '@/components/TodoList';
import StatsBar from '@/components/StatsBar';

export default function TodoPage() {
  const {
    filteredTodos,
    filter,
    setFilter,
    searchQuery,
    setSearchQuery,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    activeCount,
    completedCount,
  } = useTodos();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <Header />
        <StatsBar activeCount={activeCount} completedCount={completedCount} />
        <AddTodoForm onAdd={addTodo} />
        <FilterBar
          filter={filter}
          setFilter={setFilter}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          completedCount={completedCount}
          onClearCompleted={clearCompleted}
        />
        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />
        {filteredTodos.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-lg font-medium">
              {searchQuery
                ? 'No todos match your search.'
                : filter === 'completed'
                ? 'No completed todos yet.'
                : filter === 'active'
                ? 'No active todos. Great job!'
                : 'No todos yet. Add one above!'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
