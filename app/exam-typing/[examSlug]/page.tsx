import { notFound } from "next/navigation";
import ExamTypingFlowManager from "@/components/exam-typing/ExamTypingFlowManager";
import { getExamTypingConfig } from "@/lib/examTypingConfig";

interface ExamTypingPageProps {
  params: { examSlug: string };
}

export default function ExamTypingPage({ params }: ExamTypingPageProps) {
  const exam = getExamTypingConfig(params.examSlug);
  if (!exam) notFound();

  return <ExamTypingFlowManager exam={exam} />;
}
