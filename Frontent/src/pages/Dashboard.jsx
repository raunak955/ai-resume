import { useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import ResumeUpload from "../components/ResumeUpload";
import CircularScore from "../components/CircularScore";

const Dashboard = () => {
    const [resume, setResume] = useState(null);
    const [selfDescription, setSelfDescription] = useState("");
    const [jobDescription, setJobDescription] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();

        formData.append("resume", resume);
        formData.append("selfDescription", selfDescription);
        formData.append("jobDescription", jobDescription);

        try {
            setLoading(true);
            setError("");
            setResult(null);

            const response = await api.post(
                "/resume/analyze",
                formData
            );

            setResult(response.data.analysis);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Resume analysis failed"
            );
        } finally {
            setLoading(false);
        }
    };

    const inputStyle =
        "w-full rounded-xl border border-slate-300 p-3 outline-none focus:ring-2 focus:ring-indigo-500";

    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />

            <main className="max-w-7xl mx-auto px-5 py-10">
                <h1 className="text-3xl font-bold text-slate-800">
                    AI Resume Analyzer
                </h1>

                <p className="text-slate-500 mt-2">
                    Compare your resume with your dream job.
                </p>

                <div className="grid lg:grid-cols-2 gap-8 mt-8">
                    <form
                        onSubmit={handleSubmit}
                        className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-5"
                    >
                        <h2 className="text-xl font-semibold">
                            Upload Your Resume
                        </h2>

                        <div>
                            <label className="block mb-2 font-medium">
                                Resume PDF
                            </label>

                         <ResumeUpload onFileSelect={setResume} />

                        </div>

                        <div>
                            <label className="block mb-2 font-medium">
                                Self Description
                            </label>

                            <textarea
                                className={inputStyle}
                                rows="4"
                                placeholder="Describe your skills and experience..."
                                value={selfDescription}
                                onChange={(e) =>
                                    setSelfDescription(e.target.value)
                                }
                            />
                        </div>

                        <div>
                            <label className="block mb-2 font-medium">
                                Job Description
                            </label>

                            <textarea
                                className={inputStyle}
                                rows="6"
                                required
                                placeholder="Paste the job description..."
                                value={jobDescription}
                                onChange={(e) =>
                                    setJobDescription(e.target.value)
                                }
                            />
                        </div>

                        {error && (
                            <p className="text-red-600 bg-red-50 p-3 rounded-lg">
                                {error}
                            </p>
                        )}

                        <button
                            disabled={loading}
                            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 disabled:opacity-50 transition"
                        >
                            {loading ? "Analyzing..." : "Analyze Resume"}
                        </button>
                    </form>

                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        {!result && !loading && (
                            <div className="min-h-96 flex flex-col items-center justify-center text-center">
                                <div className="text-5xl">📄</div>

                                <h2 className="text-xl font-semibold mt-4">
                                    Your analysis will appear here
                                </h2>

                                <p className="text-slate-500 mt-2">
                                    Upload your resume to get AI-powered insights.
                                </p>
                            </div>
                        )}

                        {loading && (
                            <div className="min-h-96 flex flex-col items-center justify-center gap-4">
                                <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />

                                <p className="text-slate-500">
                                    AI is analyzing your resume...
                                </p>
                            </div>
                        )}

                        {result && (
                            <div className="space-y-6">
                                <h2 className="text-xl font-bold">
                                    Analysis Result
                                </h2>

                                <div className="bg-indigo-50 rounded-xl p-6 text-center">
                                    <p className="text-slate-600">
                                        Estimated Match Score
                                    </p>

                                    <h2 className="text-5xl font-bold text-indigo-600 my-3">
                                        {result.score}/100
                                    </h2>

                                    <div className="w-full bg-indigo-100 h-3 rounded-full overflow-hidden">
                                        <div
                                            className="bg-indigo-600 h-full rounded-full"
                                            style={{
                                                width: `${result.score}%`
                                            }}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-semibold mb-3">
                                        Strengths
                                    </h3>

                                    <div className="flex flex-wrap gap-2">
                                        {result.strengths?.map((skill, i) => (
                                            <span
                                                key={i}
                                                className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-semibold mb-3">
                                        Missing Skills
                                    </h3>

                                    <div className="flex flex-wrap gap-2">
                                        {result.missingSkills?.map((skill, i) => (
                                            <span
                                                key={i}
                                                className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-semibold mb-2">
                                        Suggestions
                                    </h3>

                                    <ul className="list-disc pl-5 space-y-2 text-slate-600">
                                        {result.suggestions?.map((item, i) => (
                                            <li key={i}>{item}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="bg-slate-100 p-4 rounded-xl">
                                    <h3 className="font-semibold mb-2">
                                        Summary
                                    </h3>

                                    <p className="text-slate-600">
                                        {result.summary}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;