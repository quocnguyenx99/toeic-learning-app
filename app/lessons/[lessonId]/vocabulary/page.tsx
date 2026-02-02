"use client";
import { useEffect, useState, use } from "react";
import { Container } from "@/components/ui/Container";
import { Loading } from "@/components/ui/Loading";
import { VocabCard } from "@/components/modules/VocabCard";
import { VocabItem } from "@/lib/parsers";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

// Mock function until we hook up real data fetching (requires server component or API wrapper)
// For now, we'll fetch via a new API route specifically for module data
// But to keep it simple, let's implement the API route next.

export default function VocabularyPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = use(params);
  const [words, setWords] = useState<VocabItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVocab = async () => {
      try {
        const res = await fetch(`/api/lessons/${lessonId}/vocabulary`);
        const json = await res.json();
        if (json.data) {
          setWords(json.data);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchVocab();
  }, [lessonId]);

  return (
    <div className="min-h-screen py-10 bg-kawaii-bg">
      <Container>
        <div className="mb-6 flex justify-between items-center">
          <Link
            href={`/lessons/${lessonId}`}
            className="text-gray-400 hover:text-kawaii-primary"
          >
            ← Modules
          </Link>
          <h1 className="text-2xl font-bold text-kawaii-text">Vocabulary</h1>
        </div>

        {loading ? (
          <Loading />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {/* We will map words here */}
            {words.length === 0 ? (
              <p className="col-span-3 text-center text-gray-400">
                No vocabulary file found or file is empty.
                <br />
                Ensure `vocabulary.xlsx` exists in the lesson folder.
              </p>
            ) : (
              words.map((w, idx) => <VocabCard key={idx} item={w} />)
            )}
          </div>
        )}
      </Container>
    </div>
  );
}
