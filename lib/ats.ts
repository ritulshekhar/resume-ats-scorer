import natural from "natural";

export function calculateATS(resume: string, jd: string) {
  const tokenizer = new natural.WordTokenizer();

  const resumeTokens = tokenizer.tokenize(resume.toLowerCase());
  const jdTokens = tokenizer.tokenize(jd.toLowerCase());

  const resumeSet = new Set(resumeTokens);
  const jdSet = new Set(jdTokens);

  const matched = [...jdSet].filter(word => resumeSet.has(word));
  const missing = [...jdSet].filter(word => !resumeSet.has(word));

  const score = Math.min(
    100,
    Math.round((matched.length / jdSet.size) * 100)
  );

  return {
    score,
    matched: matched.slice(0, 20),
    missing: missing.slice(0, 20)
  };
}
