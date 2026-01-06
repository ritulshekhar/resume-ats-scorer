export default function ResumeUpload({ setFile }: any) {
  return (
    <input
      type="file"
      accept="application/pdf"
      onChange={(e) => setFile(e.target.files?.[0])}
      className="p-3 border rounded w-full"
    />
  );
}
