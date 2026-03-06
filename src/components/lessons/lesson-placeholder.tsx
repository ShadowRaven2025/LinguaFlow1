import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface LessonPlaceholderProps {
  language: string;
  level: string;
  topic: string;
  lesson: string;
}

function humanizeSlug(value: string) {
  return value
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function LessonPlaceholder({ language, level, topic, lesson }: LessonPlaceholderProps) {
  const languageLabel = language === "english" ? "English" : language === "german" ? "German" : language;
  const levelLabel = level.toUpperCase();

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white">
      <div className="mx-auto flex max-w-3xl flex-col gap-6 pt-12">
        <Card className="border-white/10 bg-white/5">
          <CardHeader>
            <CardTitle>Lesson In Progress</CardTitle>
            <CardDescription className="text-white/70">
              This lesson route exists, but the final content is not ready yet.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border border-white/10 bg-black/20 p-4 text-sm">
              <p>
                <strong>Language:</strong> {languageLabel}
              </p>
              <p>
                <strong>Level:</strong> {levelLabel}
              </p>
              <p>
                <strong>Topic:</strong> {humanizeSlug(topic)}
              </p>
              <p>
                <strong>Lesson:</strong> {humanizeSlug(lesson)}
              </p>
            </div>
            <div className="flex gap-3">
              <Link href={`/lessons/${language}/${level}`}>
                <Button>Back To Level</Button>
              </Link>
              <Link href="/lessons">
                <Button variant="outline">All Courses</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
