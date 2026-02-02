"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { MCQPart56Item } from "@/lib/parsers";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

export const MCQQuiz = ({
  item,
  onNext,
}: {
  item: MCQPart56Item;
  onNext: () => void;
}) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);

  // Normalize correct answer
  const correct = item.Correct?.trim().toUpperCase();

  const handleSelect = async (opt: string) => {
    if (selected) return; // Prevent change after selection
    setSelected(opt);

    // Call Gemini for explanation
    setLoadingAI(true);
    try {
      const res = await fetch("/api/gemini/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: item.Question,
          options: { A: item.A, B: item.B, C: item.C, D: item.D },
          userAnswer: opt,
          correctAnswer: correct,
          context: "TOEIC Part 5/6",
        }),
      });
      const json = await res.json();
      if (json.explanation) {
        setExplanation(json.explanation);
      }
    } catch (e) {
      console.error(e);
      setExplanation("Could not load AI explanation. Please check connection.");
    } finally {
      setLoadingAI(false);
    }
  };

  const options = ["A", "B", "C", "D"];

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="p-8">
        <h3 className="text-xl font-medium text-gray-800 mb-6">
          {item.Question}
        </h3>

        <div className="space-y-3">
          {options.map((opt) => {
            const val = item[opt as keyof MCQPart56Item];
            // Determine state
            let stateClass =
              "bg-white border-gray-200 hover:border-kawaii-primary";
            if (selected) {
              if (opt === correct)
                stateClass =
                  "bg-kawaii-success border-kawaii-success text-gray-800";
              else if (selected === opt)
                stateClass = "bg-kawaii-error border-kawaii-error text-white";
              else stateClass = "opacity-50";
            }

            return (
              <div
                key={opt}
                onClick={() => handleSelect(opt)}
                className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${stateClass}`}
              >
                <span className="font-bold mr-2">{opt}.</span> {val}
              </div>
            );
          })}
        </div>

        <AnimatePresence>
          {(selected || loadingAI) && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-6 bg-blue-50 rounded-xl p-4 border border-blue-100"
            >
              <div className="flex items-center gap-2 text-kawaii-primary font-bold mb-2">
                <Sparkles size={18} /> Prof. Gemini says:
              </div>
              {loadingAI ? (
                <p className="text-gray-500 animate-pulse">Thinking...</p>
              ) : (
                <div className="prose prose-sm text-gray-700 whitespace-pre-wrap">
                  {explanation}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {selected && (
          <div className="mt-6 flex justify-end">
            <Button onClick={onNext}>Next Question →</Button>
          </div>
        )}
      </Card>
    </div>
  );
};
