import { TodoList } from "@/components/TodoList";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-lg mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Todos</h1>
          <p className="text-gray-500 mt-1">Keep track of what needs to get done.</p>
        </div>

        <TodoList />
      </div>
    </main>
  );
}
