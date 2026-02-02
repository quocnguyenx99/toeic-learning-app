"use client";

import { Container } from "@/components/ui/Container";
import { Loading } from "@/components/ui/Loading";
import { MCQQuiz } from "@/components/modules/MCQQuiz";
import { MCQPart56Item } from "@/lib/parsers";
import { useEffect, useState, use } from "react";

export default function Part56Page({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = use(params);
  const [questions, setQuestions] = useState<MCQPart56Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await fetch(`/api/lessons/${lessonId}/part56`);
        const json = await res.json();
        if (json.data) {
          setQuestions(json.data);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, [lessonId]);

  if (loading)
    return (
      <Container className="py-10">
        <Loading />
      </Container>
    );

  return (
    <div className="min-h-screen py-10 bg-kawaii-bg">
      <Container>
        <h1 className="text-2xl font-bold text-kawaii-text mb-2 text-center">
          Part 5 & 6 Practice
        </h1>
        <p className="text-center text-gray-400 mb-8">
          Question {idx + 1} of {questions.length}
        </p>

        {questions.length > 0 ? (
          idx < questions.length ? (
            <MCQQuiz
              key={idx}
              item={questions[idx]}
              onNext={() => setIdx(idx + 1)}
            />
          ) : (
            <div className="text-center py-10">
              <h2 className="text-2xl font-bold text-kawaii-primary mb-4">
                You finished all questions! 🎉
              </h2>
              <p>Take a break or try another module.</p>
            </div>
          )
        ) : (
          <div className="text-center text-gray-400">
            No questions found. Ensure `mcq_part56.xlsx` exists.
          </div>
        )}
      </Container>
    </div>
  );
}
