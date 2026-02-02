import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Book, FileText, Layers, CheckCircle, Zap } from "lucide-react";

interface Props {
  params: Promise<{ lessonId: string }>;
  searchParams: Promise<{ name?: string }>;
}

export default async function LessonPage({ params, searchParams }: Props) {
  const { lessonId } = await params;
  const { name } = await searchParams;
  const lessonName = name || "Lesson";

  const modules = [
    {
      id: "vocabulary",
      title: "Vocabulary",
      desc: "Flashcards & Active Recall",
      icon: Book,
      color: "bg-kawaii-primary",
      href: `/lessons/${lessonId}/vocabulary`,
    },
    {
      id: "reading",
      title: "Reading",
      desc: "Contextual Reading",
      icon: FileText,
      color: "bg-kawaii-secondary",
      href: `/lessons/${lessonId}/reading`,
    },
    {
      id: "collocations",
      title: "Collocations",
      desc: "Learn specific pairings",
      icon: Layers,
      color: "bg-kawaii-accent",
      href: `/lessons/${lessonId}/collocations`,
    },
    {
      id: "part56",
      title: "Part 5 & 6",
      desc: "Practice MCQ with AI",
      icon: CheckCircle,
      color: "bg-kawaii-warning",
      href: `/lessons/${lessonId}/part56`,
    },
    {
      id: "quick-quiz",
      title: "Quick Quiz",
      desc: "6 Minutes Challenge",
      icon: Zap,
      color: "bg-kawaii-error",
      href: `/lessons/${lessonId}/quick-quiz`,
    },
  ];

  return (
    <div className="min-h-screen py-10 bg-kawaii-bg">
      <Container>
        <div className="mb-8">
          <Link
            href="/"
            className="text-gray-400 hover:text-kawaii-primary transition-colors"
          >
            ← Back to Lessons
          </Link>
          <h1 className="text-3xl font-bold text-kawaii-text mt-2">
            {lessonName}
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((m) => (
            <Link href={m.href} key={m.id}>
              <Card
                hoverEffect
                className="group relative overflow-hidden h-full flex flex-col justify-between border-2 border-transparent hover:border-gray-200"
              >
                <div
                  className={`absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-20 group-hover:scale-110 transition-transform ${m.color}`}
                />

                <div>
                  <div
                    className={`w-12 h-12 rounded-2xl ${m.color} text-white flex items-center justify-center mb-4 shadow-sm`}
                  >
                    <m.icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{m.title}</h3>
                  <p className="text-gray-500 text-sm mt-1">{m.desc}</p>
                </div>

                <div className="mt-6 flex justify-end">
                  <span className="text-sm font-semibold text-gray-400 group-hover:text-kawaii-primary transition-colors">
                    Start →
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
