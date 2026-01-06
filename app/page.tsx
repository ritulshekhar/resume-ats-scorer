"use client";

import { useState } from "react";
import ResumeUpload from "@/components/ResumeUpload";
import JobDescription from "@/components/JobDescription";
import ScoreCard from "@/components/ScoreCard";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [jd, setJD] = useState("");
  const [result, setResult] = useState<any>(null);

  async function analyze() {
    if (!file || !jd) return alert("Upload resume & JD");

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("jd", jd);

    const res = await fetch("/api/score", {
      method: "POST",
      body: formData
    });

    setResult(await res.json());
  }

  return (
    <main className="max-w-3xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6">
        Resume ATS Checker
      </h1>

      <ResumeUpload setFile={setFile} />
      <div className="my-4">
        <JobDescription setJD={setJD} />
      </div>

      <button
        onClick={analyze}
        className="bg-blue-600 px-6 py-3 rounded font-semibold"
      >
        Analyze Resume
      </button>

      {result && <ScoreCard data={result} />}
    </main>
  );
}
