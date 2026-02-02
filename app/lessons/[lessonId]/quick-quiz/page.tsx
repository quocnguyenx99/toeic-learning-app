"use client";

import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Loading } from "@/components/ui/Loading";
import { QuickQuizItem } from "@/lib/parsers";
import { useEffect, useState, useRef, use } from "react";
import { AlertCircle, CheckCircle, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function QuickQuizPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = use(params);
  const [questions, setQuestions] = useState<QuickQuizItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [started, setStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(360); // 6 minutes
  const [finished, setFinished] = useState(false);

  // User answers
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [score, setScore] = useState(0);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await fetch(`/api/lessons/${lessonId}/quick-quiz`);
        const json = await res.json();
        // Standardize output if needed.
        // For simplicity assuming parser returns {Question, Options: "A,B,C,D", Answer: "A"}
        // or Options is array. If string, split it.
        if (json.data) {
          const formatted = json.data.map((q: any) => ({
            ...q,
            Options:
              typeof q.Options === "string"
                ? q.Options.split(/,|\n/)
                : q.Options,
          }));
          setQuestions(formatted);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [lessonId]);

  useEffect(() => {
    if (started && timeLeft > 0 && !finished) {
      timerRef.current = setInterval(() => {
        setTimeLeft((p) => p - 1);
      }, 1000);
    } else if (timeLeft === 0 && started && !finished) {
      finishQuiz();
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [started, timeLeft, finished]);

  const startQuiz = () => {
    setStarted(true);
  };

  const finishQuiz = () => {
    setFinished(true);
    if (timerRef.current) clearInterval(timerRef.current);

    // Calculate score
    let s = 0;
    questions.forEach((q, idx) => {
      if (
        answers[idx]?.trim().toLowerCase() === q.Answer.trim().toLowerCase()
      ) {
        s++;
      }
    });
    setScore(s);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  if (loading)
    return (
      <Container className="py-10">
        <Loading />
      </Container>
    );

  if (!started) {
    return (
      <div className="min-h-screen py-10 bg-kawaii-bg flex flex-col items-center justify-center">
        <Container className="text-center">
          <h1 className="text-3xl font-bold text-kawaii-text mb-4">
            6-Minute Challenge ⚡
          </h1>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">
            You have 6 minutes to answer {questions.length} questions. Speed and
            accuracy are key!
          </p>
          <Button
            size="lg"
            onClick={startQuiz}
            disabled={questions.length === 0}
          >
            {questions.length > 0 ? "Start Timer" : "No Questions Found"}
          </Button>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-6 bg-kawaii-bg">
      <Container>
        {/* Header Bar */}
        <div className="sticky top-4 z-10 bg-white/80 backdrop-blur-md rounded-full shadow-sm px-6 py-3 flex justify-between items-center mb-8">
          <h2 className="font-bold text-kawaii-text">Quick Quiz</h2>
          <div
            className={`flex items-center gap-2 font-mono text-xl font-bold ${timeLeft < 60 ? "text-red-500 animate-pulse" : "text-kawaii-primary"}`}
          >
            <Clock size={20} />
            {formatTime(timeLeft)}
          </div>
        </div>

        {!finished ? (
          <div className="space-y-6">
            {questions.map((q, idx) => (
              <Card key={idx} className="p-6">
                <h3 className="font-semibold text-lg mb-4">
                  {idx + 1}. {q.Question}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {q.Options.map((opt: string, optIdx: number) => {
                    const val = opt.trim();
                    const isSelected = answers[idx] === val;
                    return (
                      <button
                        key={optIdx}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [idx]: val }))
                        }
                        className={`p-3 rounded-lg border-2 text-left transition-all ${
                          isSelected
                            ? "border-kawaii-primary bg-kawaii-primary/10 text-kawaii-primary"
                            : "border-gray-100 hover:border-gray-200"
                        }`}
                      >
                        {val}
                      </button>
                    );
                  })}
                </div>
              </Card>
            ))}
            <div className="flex justify-end pt-4 pb-10">
              <Button
                onClick={finishQuiz}
                className="bg-kawaii-success text-gray-800"
              >
                Submit Answers
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-3xl p-8 shadow-lg max-w-lg mx-auto"
            >
              <h2 className="text-3xl font-bold text-kawaii-text mb-2">
                Time's Up! 🏁
              </h2>
              <p className="text-gray-500 mb-6">Here is how you did:</p>

              <div className="text-6xl font-extrabold text-kawaii-primary mb-6">
                {score}{" "}
                <span className="text-2xl text-gray-300">
                  / {questions.length}
                </span>
              </div>

              <div className="text-left space-y-4 max-h-[400px] overflow-y-auto">
                {questions.map((q, idx) => {
                  const userAns = answers[idx];
                  const correctAns = q.Answer.trim(); // Assume answer is the value string not index
                  // If Answer is just "A", we need to map to value?
                  // Let's assume PRD says Input is Excel. Usually Answer is "A" or the text.
                  // Logic here depends on Excel format. Assuming "Answer" column contains the full text OR the Option letter.
                  // For this QuickQuiz, generic matching.

                  const isCorrect =
                    userAns?.toLowerCase() === correctAns.toLowerCase();
                  return (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border ${isCorrect ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}`}
                    >
                      <div className="flex gap-2">
                        {isCorrect ? (
                          <CheckCircle className="text-green-500" size={20} />
                        ) : (
                          <AlertCircle className="text-red-500" size={20} />
                        )}
                        <div>
                          <p className="font-semibold text-gray-800">
                            {q.Question}
                          </p>
                          <p className="text-sm mt-1">
                            Your answer:{" "}
                            <span className="font-bold">{userAns || "-"}</span>
                          </p>
                          {!isCorrect && (
                            <p className="text-sm text-green-600">
                              Correct: <b>{correctAns}</b>
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Button className="mt-8" onClick={() => window.location.reload()}>
                Try Again
              </Button>
            </motion.div>
          </div>
        )}
      </Container>
    </div>
  );
}
