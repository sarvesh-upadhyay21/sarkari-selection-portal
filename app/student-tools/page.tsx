import type { Metadata } from "next";
import React, { Suspense } from "react";
import StudentToolsHub from "@/components/student-tools/StudentToolsHub";

export const metadata: Metadata = {
  title: "Student Utility Tools — Age, Percentage, CGPA, Resume Maker, Photo Resizer & PDF Tools • Sarkari Selection",
  description:
    "Free online Age Calculator, Percentage Calculator, CGPA to Percentage Converter, Resume PDF Maker, Sarkari Photo & Signature Resizer, and PDF Merge/Split/Compress/JPG to PDF tools.",
};

export default function StudentToolsPage() {
  return (
    <Suspense fallback={<div className="py-10 text-center text-sm text-slate-500">Loading Student Tools...</div>}>
      <StudentToolsHub />
    </Suspense>
  );
}
