import React, { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function Recommendations() {
  const [data, setData] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("http://localhost:5000/users/recommendations", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        return res.json();
      })
      .then(setData)
      .catch((err) => setData({ error: err.message }));
  }, [token]);

  if (!data) return <div className="p-4">Loading…</div>;
  if (data.error) return <div className="p-4 text-red-500">Error: {data.error}</div>;

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white rounded-2xl shadow-lg">
      <h1 className="text-2xl font-bold mb-6 text-center text-indigo-700">
        💼 Your Financial Recommendations
      </h1>

      {/* Rule-Based Suggestions */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 border-b pb-2 mb-3">
          🧾 Rule-based Suggestions
        </h2>
        <ul className="list-disc ml-6 space-y-1 text-gray-700">
          {data.rules_recommendations.map((r, i) => (
            <li key={i}>{r.note}</li>
          ))}
        </ul>
      </section>

      {/* AI Tips */}
      <section className="mb-8">
  <h2 className="text-xl font-semibold text-gray-800 border-b pb-2 mb-3">
    🤖 AI-Powered Personalized Tips
  </h2>
  <div className="prose prose-indigo max-w-none bg-gray-50 p-4 rounded-lg border border-gray-200">
    <ReactMarkdown remarkPlugins={[remarkGfm]}>
      {
        typeof data.ai_tips === "string"
          ? data.ai_tips.replace(/##/g, "###")
          : JSON.stringify(data.ai_tips, null, 2)
      }
    </ReactMarkdown>
  </div>
</section>


      {/* Spending Analysis */}
      <section>
        <h2 className="text-xl font-semibold text-gray-800 border-b pb-2 mb-3">
          📊 Spending Analysis
        </h2>
        <pre className="bg-gray-100 p-3 rounded-lg text-sm text-gray-700 overflow-x-auto">
          {JSON.stringify(data.analysis, null, 2)}
        </pre>
      </section>
    </div>
  );
}
