"use client";

import { BookOpen } from "lucide-react";
import { t, Language } from "@/lib/i18n";

interface Book {
  title: string;
  author: string;
  description: string;
}

interface BookData {
  title: string;
  books: Book[];
}

export default function BookRecommendations({ data, language }: { data: BookData; language: Language }) {
  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-4">
        <BookOpen className="w-5 h-5 text-accent" />
        <h3 className="text-lg font-semibold text-primary">{data.title}</h3>
      </div>
      <div className="space-y-3">
        {data.books.map((book, i) => (
          <div key={i} className="p-4 rounded-xl bg-surface border border-soft">
            <p className="font-semibold text-primary text-body-lg">{book.title}</p>
            <p className="text-sm text-accent mt-0.5">{book.author}</p>
            <p className="text-sm text-muted mt-2 leading-relaxed">{book.description}</p>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted mt-4">{t(language, "privacyNote")}</p>
    </div>
  );
}
