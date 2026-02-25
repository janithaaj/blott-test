import { Header } from "@/components/Header";
import { NewsList } from "@/components/NewsList";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <section className="mb-10 md:mb-12" aria-label="Latest news">
          <h1 className="text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl md:text-4xl">
            <span className="block">Latest News</span>
            <span className="mt-1 block border-b border-white pb-1" aria-hidden />
            <span className="mt-2 block">
              From <span className="border-b border-white pb-1">the World®</span>
            </span>
          </h1>
        </section>
        <NewsList />
      </main>
    </div>
  );
}
