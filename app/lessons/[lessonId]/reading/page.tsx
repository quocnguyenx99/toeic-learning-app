"use client";

import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Loading } from "@/components/ui/Loading";
import { useEffect, useState, use } from "react";

export default function ReadingPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = use(params);
  const [paragraphs, setParagraphs] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReading = async () => {
      try {
        const res = await fetch(`/api/lessons/${lessonId}/reading`);
        const json = await res.json();
        if (json.data) {
          setParagraphs(json.data);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchReading();
  }, [lessonId]);

  return (
    <div className="min-h-screen py-10 bg-kawaii-bg">
      <Container>
        <h1 className="text-2xl font-bold text-kawaii-text mb-6">
          Reading Practice 📖
        </h1>
        {loading ? (
          <Loading />
        ) : (
          <Card className="max-w-3xl mx-auto space-y-4">
            {paragraphs.length > 0 ? (
              paragraphs.map((p, idx) => (
                <p key={idx} className="leading-relaxed text-gray-700 text-lg">
                  {p}
                </p>
              ))
            ) : (
              <div className="text-center text-gray-400 py-10">
                <p>No reading content found.</p>
                <p className="text-sm">
                  Ensure `voca.docs` exists in the lesson folder.
                </p>
              </div>
            )}
          </Card>
        )}
      </Container>
    </div>
  );
}
