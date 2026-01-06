export default function JobDescription({ setJD }: any) {
  return (
    <textarea
      rows={6}
      placeholder="Paste job description..."
      onChange={(e) => setJD(e.target.value)}
      className="w-full p-3 text-black rounded"
    />
  );
}
