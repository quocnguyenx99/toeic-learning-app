"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Loading } from "@/components/ui/Loading";
import { RefreshCw, BookOpen } from "lucide-react";

interface Lesson {
  id: string;
  name: string;
  number: number;
  files: any[];
}

export default function Home() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);

  const fetchLessons = async () => {
    try {
      setSyncing(true);
      const res = await fetch("/api/drive/sync");
      const data = await res.json();
      if (data.lessons) {
        setLessons(data.lessons);
      }
    } catch (error) {
      console.error("Failed to fetch lessons", error);
    } finally {
      setLoading(false);
      setSyncing(false);
    }
  };

  useEffect(() => {
    fetchLessons();
  }, []);

  return (
    <main className="min-h-screen py-10 bg-gradient-to-b from-kawaii-bg to-white">
      <Container>
        <div className="flex flex-col items-center mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-kawaii-primary mb-2 tracking-tight">
            My TOEIC Journey 🌸
          </h1>
          <p className="text-gray-500 mb-6">Let's learn something new today!</p>

          <Button
            onClick={fetchLessons}
            disabled={syncing}
            className="flex items-center gap-2"
          >
            <RefreshCw className={syncing ? "animate-spin" : ""} size={18} />
            {syncing ? "Syncing..." : "Sync Lessons"}
          </Button>
        </div>

        {loading ? (
          <Loading />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lessons.map((lesson) => (
              <Link
                href={`/lessons/${lesson.id}?name=${encodeURIComponent(lesson.name)}`}
                key={lesson.id}
              >
                <Card
                  hoverEffect
                  className="h-full flex flex-col items-center justify-center text-center gap-4 border-2 border-transparent hover:border-kawaii-secondary bg-white"
                >
                  <div className="w-16 h-16 bg-kawaii-success rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-sm">
                    {lesson.number}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-kawaii-text">
                      {lesson.name}
                    </h2>
                    <p className="text-sm text-gray-400 mt-1">
                      {lesson.files.length} Modules
                    </p>
                  </div>
                  <div className="mt-2 text-kawaii-primary flex items-center gap-1 font-semibold">
                    <BookOpen size={16} /> Open Lesson
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}

        {!loading && lessons.length === 0 && (
          <div className="text-center text-gray-400 mt-10">
            <p>No lessons found.</p>
            <p className="text-sm">
              Make sure you have folders strictly named "Lesson_X" <br /> and
              shared with the Service Account.
            </p>
          </div>
        )}
      </Container>
    </main>
  );
}
