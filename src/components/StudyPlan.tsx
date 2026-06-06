"use client";

import { useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import { t, Language } from "@/lib/i18n";

interface Todo {
  id: number;
  task: string;
  deadline: string;
  priority: string;
  completed: boolean;
}

interface StudyPlanData {
  title: string;
  todos: Todo[];
  tips: string[];
}

const priorityColors: Record<string, string> = {
  high: "bg-red-500/15 text-red-400",
  medium: "bg-yellow-500/15 text-yellow-400",
  low: "bg-mint/15 text-mint",
};

export default function StudyPlan({ data, language }: { data: StudyPlanData; language: Language }) {
  const [todos, setTodos] = useState(data.todos);

  const toggleTodo = (id: number) => {
    setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
  };

  const priorityLabel = (p: string) => {
    if (p === "high") return t(language, "high");
    if (p === "medium") return t(language, "medium");
    if (p === "low") return t(language, "low");
    return p;
  };

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-primary mb-4">{data.title}</h3>

      <div className="space-y-3 mb-6">
        {todos.map((todo) => (
          <div
            key={todo.id}
            className={`flex items-start gap-3 p-4 rounded-xl border transition-all ${
              todo.completed ? "bg-surface/50 border-slate-700/20 opacity-60" : "bg-surface border-soft"
            }`}
          >
            <button onClick={() => toggleTodo(todo.id)} className="mt-0.5 flex-shrink-0">
              {todo.completed ? (
                <CheckCircle2 className="w-6 h-6 text-accent" />
              ) : (
                <Circle className="w-6 h-6 text-slate-600" />
              )}
            </button>
            <div className="flex-1 min-w-0">
              <p className={`font-medium text-body-lg ${todo.completed ? "line-through text-muted" : "text-primary"}`}>
                {todo.task}
              </p>
              <div className="flex gap-2 mt-1.5">
                <span className="text-sm text-muted">
                  {t(language, "deadline")}: {todo.deadline}
                </span>
                <span className={`text-sm px-2 py-0.5 rounded-full ${priorityColors[todo.priority] || ""}`}>
                  {priorityLabel(todo.priority)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {data.tips.length > 0 && (
        <div className="bg-accent-muted/10 rounded-xl p-4 border border-accent-muted/20">
          <h4 className="text-sm font-semibold text-accent mb-2">{t(language, "tips")}</h4>
          <ul className="space-y-1.5">
            {data.tips.map((tip, i) => (
              <li key={i} className="text-body-lg text-muted flex items-start gap-2">
                <span>💡</span> {tip}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
