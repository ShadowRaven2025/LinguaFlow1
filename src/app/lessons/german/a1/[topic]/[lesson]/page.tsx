import { LessonPlaceholder } from "@/components/lessons/lesson-placeholder";

interface PageProps {
  params: Promise<{
    topic: string;
    lesson: string;
  }>;
}

export default async function GermanA1FallbackLessonPage({ params }: PageProps) {
  const { topic, lesson } = await params;

  return (
    <LessonPlaceholder
      language="german"
      level="a1"
      topic={topic}
      lesson={lesson}
    />
  );
}
