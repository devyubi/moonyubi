"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

// 검색 결과 타입
interface Post {
  id: string;
  title: string;
  content: string;
}

// 텍스트 안에서 검색어를 하이라이트 처리하는 함수
function highlightText(text: string, keyword: string) {
  if (!keyword) return text;

  const regex = new RegExp(`(${keyword})`, "gi");
  const parts = text.split(regex);

  return parts.map((part, idx) =>
    regex.test(part) ? (
      <mark key={idx} className="bg-yellow-200 text-black rounded px-1">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("query") || "";
  const [results, setResults] = useState<Post[]>([]);

  useEffect(() => {
    if (!query) return;

    const fetchResults = async () => {
      const { data, error } = await supabase
        .from("posts")
        .select("id, title, content")
        .or(`title.ilike.%${query}%,content.ilike.%${query}%`);

      if (!error) setResults(data as Post[]);
    };

    fetchResults();
  }, [query]);

  return (
    <main className="px-6 py-8">
      <h1 className="text-2xl font-bold mb-6">
        검색 결과: <span className="text-blue-500">{query}</span>
      </h1>

      {results.length === 0 ? (
        <p>검색 결과가 없습니다.</p>
      ) : (
        <ul className="space-y-4">
          {results.map((post) => (
            <li key={post.id} className="border-b pb-3">
              <h2 className="font-semibold text-lg">
                {highlightText(post.title, query)}
              </h2>
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                {highlightText(post.content, query)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
