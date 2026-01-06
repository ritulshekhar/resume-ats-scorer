export default function ScoreCard({ data }: any) {
  return (
    <div className="bg-slate-800 p-6 rounded">
      <h2 className="text-3xl font-bold">ATS Score: {data.score}%</h2>

      <h3 className="mt-4 font-semibold">Matched Keywords</h3>
      <p className="text-green-400">{data.matched.join(", ")}</p>

      <h3 className="mt-4 font-semibold">Missing Keywords</h3>
      <p className="text-red-400">{data.missing.join(", ")}</p>
    </div>
  );
}
