import { CheckSquare } from 'lucide-react';

export default function Header() {
  return (
    <div className="flex items-center gap-3 mb-8">
      <div className="bg-indigo-500 text-white p-2 rounded-xl shadow-lg">
        <CheckSquare size={28} />
      </div>
      <div>
        <h1 className="text-3xl font-bold text-gray-800 leading-tight">My Todos</h1>
        <p className="text-sm text-gray-400">Stay organized, stay productive</p>
      </div>
    </div>
  );
}
