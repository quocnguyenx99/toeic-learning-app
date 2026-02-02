"use client";

import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Loading } from "@/components/ui/Loading";
import { Button } from "@/components/ui/Button";
import { CollocationItem } from "@/lib/parsers";
import { useEffect, useState, use } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CollocationPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = use(params);
  const [items, setItems] = useState<CollocationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<"learn" | "quiz">("learn");
  const [quizIndex, setQuizIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    const fetchCollocations = async () => {
      try {
        const res = await fetch(`/api/lessons/${lessonId}/collocations`);
        const json = await res.json();
        if (json.data) {
          setItems(json.data);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchCollocations();
  }, [lessonId]);

  const handleNext = () => {
    setShowAnswer(false);
    setQuizIndex((prev) => (prev + 1) % items.length);
  };

  if (loading)
    return (
      <Container className="py-10">
        <Loading />
      </Container>
    );

  return (
    <div className="min-h-screen py-10 bg-kawaii-bg">
      <Container>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-kawaii-text">Collocations</h1>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={mode === "learn" ? "primary" : "ghost"}
              onClick={() => setMode("learn")}
            >
              Learn
            </Button>
            <Button
              size="sm"
              variant={mode === "quiz" ? "primary" : "ghost"}
              onClick={() => setMode("quiz")}
            >
              Quiz
            </Button>
          </div>
        </div>

        {items.length === 0 && (
          <div className="text-center text-gray-400 py-10">
            No collocations found. <br /> Ensure `collocations.xlsx` exists with
            columns: Collocation, Meaning.
          </div>
        )}

        {mode === "learn" ? (
          <div className="grid gap-4">
            {items.map((item, idx) => (
              <Card
                key={idx}
                className="flex flex-col md:flex-row justify-between items-start md:items-center"
              >
                <div>
                  <h3 className="text-lg font-bold text-kawaii-primary">
                    {item.Collocation}
                  </h3>
                  {item.Example && (
                    <p className="text-sm text-gray-500 italic mt-1">
                      "{item.Example}"
                    </p>
                  )}
                </div>
                <p className="text-kawaii-text font-medium mt-2 md:mt-0">
                  {item.Meaning}
                </p>
              </Card>
            ))}
          </div>
        ) : (
          items.length > 0 && (
            <div className="max-w-xl mx-auto text-center">
              <Card className="min-h-[300px] flex flex-col items-center justify-center p-10">
                <p className="text-gray-400 mb-4">
                  Question {quizIndex + 1} / {items.length}
                </p>
                <h2 className="text-3xl font-bold text-kawaii-text mb-8">
                  {items[quizIndex].Collocation.replace(/_/g, "...")}
                </h2>{" "}
                {/* Simple cloze if "_" exists, else show full */}
                <AnimatePresence mode="wait">
                  {showAnswer ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xl font-semibold text-kawaii-primary"
                    >
                      {items[quizIndex].Meaning}
                      <div className="text-base text-gray-500 mt-2">
                        {items[quizIndex].Collocation}
                      </div>
                    </motion.div>
                  ) : (
                    <Button onClick={() => setShowAnswer(true)}>
                      Show Meaning
                    </Button>
                  )}
                </AnimatePresence>
              </Card>
              <div className="mt-6 flex justify-center gap-4">
                <Button
                  variant="secondary"
                  onClick={() => {
                    setQuizIndex(
                      (prev) => (prev - 1 + items.length) % items.length,
                    );
                    setShowAnswer(false);
                  }}
                >
                  Prev
                </Button>
                <Button variant="primary" onClick={handleNext}>
                  Next
                </Button>
              </div>
            </div>
          )
        )}
      </Container>
    </div>
  );
}
