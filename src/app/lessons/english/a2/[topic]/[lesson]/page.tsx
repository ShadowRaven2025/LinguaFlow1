import { LessonPlaceholder } from "@/components/lessons/lesson-placeholder";

interface PageProps {
  params: Promise<{
    topic: string;
    lesson: string;
  }>;
}

export default async function EnglishA2FallbackLessonPage({ params }: PageProps) {
  const { topic, lesson } = await params;

  return (
    <LessonPlaceholder
      language="english"
      level="a2"
      topic={topic}
      lesson={lesson}
    />
  );
}
