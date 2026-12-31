export const analyzeResume = async (
    resume,
    selfDescription,
    jobDescription
) => {

    const prompt = `
You are a professional technical recruiter.

Analyze the candidate's resume against
the given job description.

Resume:
${resume}

Candidate Description:
${selfDescription}

Job Description:
${jobDescription}

Give an estimated match score from 0 to 100.

Identify:
- Candidate strengths
- Missing skills
- Resume improvement suggestions
- Overall summary

Do not invent candidate skills.
Return JSON in this format:

{
    "score": 75,
    "strengths": ["React", "Node.js"],
    "missingSkills": ["Docker", "TypeScript"],
    "suggestions": ["Add more project details"],
    "summary": "The candidate is a good match"
}
Return valid JSON only.
`;


    const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-goog-api-key": process.env.GEMINI_API_KEY
            },

            body: JSON.stringify({
                contents: [
                    {
                        parts: [
                            {
                                text: prompt
                            }
                        ]
                    }
                ],

                generationConfig: {
                    responseMimeType: "application/json"
                }
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.error?.message || "Gemini API failed"
        );
    }

    const result =
        data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!result) {
        throw new Error("Empty AI response");
    }

    return JSON.parse(result);
}; 