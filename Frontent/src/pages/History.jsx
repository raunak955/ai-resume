import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import CircularScore from "../components/CircularScore";

const History = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const response = await api.get(
                    "/resume/history"
                );

                setHistory(response.data.history);
            } catch (error) {
                console.log(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, []);

    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />

            <main className="max-w-5xl mx-auto px-5 py-10">
                <h1 className="text-3xl font-bold text-slate-800">
                    Analysis History
                </h1>

                <p className="text-slate-500 mt-2">
                    View your previous resume analyses.
                </p>

                {loading && (
                    <p className="mt-8">Loading...</p>
                )}

                {!loading && history.length === 0 && (
                    <div className="bg-white p-10 rounded-2xl text-center mt-8">
                        No analysis found
                    </div>
                )}

                <div className="grid md:grid-cols-2 gap-5 mt-8">
                    {history.map((item) => (
                        <div
                            key={item._id}
                            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
                        >
                            <div className="flex justify-between items-center">
                                <h2 className="font-semibold">
                                    Resume Analysis
                                </h2>

                               <CircularScore score={item.score} />
                               
                            </div>

                            <p className="text-sm text-slate-500 mt-3">
                                {new Date(item.createdAt).toLocaleDateString()}
                            </p>

                            <p className="text-slate-600 mt-4">
                                {item.summary}
                            </p>

                            <h3 className="font-semibold mt-4">
                                Missing Skills
                            </h3>

                            <div className="flex flex-wrap gap-2 mt-2">
                                {item.missingSkills?.map((skill, i) => (
                                    <span
                                        key={i}
                                        className="bg-red-50 text-red-600 px-3 py-1 rounded-full text-sm"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default History;