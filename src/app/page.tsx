"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="px-6 py-8">
      {/* Hero */}
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold text-blue-600">Moonyubi</h1>
        <p className="mt-2 text-gray-600">
          개발 블로그 & 포트폴리오 노트 플랫폼
        </p>
        <div className="mt-6">
          <Link
            href="/editor"
            className="px-6 py-3 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition"
          >
            글 작성하기
          </Link>
        </div>
      </section>

      {/* 최근 글 */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">최근 글</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((id) => (
            <article
              key={id}
              className="p-4 border rounded-lg hover:shadow transition"
            >
              <h3 className="font-bold text-lg">샘플 글 제목 {id}</h3>
              <p className="text-gray-500 text-sm mt-2">
                글 요약 내용이 여기에 들어갑니다...
              </p>
              <Link
                href={`/post/${id}`}
                className="inline-block mt-3 text-blue-500 hover:underline"
              >
                더보기 →
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* 인기 글 */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">인기 글</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[4, 5, 6].map((id) => (
            <article
              key={id}
              className="p-4 border rounded-lg hover:shadow transition"
            >
              <h3 className="font-bold text-lg">인기 글 {id}</h3>
              <p className="text-gray-500 text-sm mt-2">
                많은 사람들이 본 글 요약...
              </p>
              <Link
                href={`/post/${id}`}
                className="inline-block mt-3 text-blue-500 hover:underline"
              >
                더보기 →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
