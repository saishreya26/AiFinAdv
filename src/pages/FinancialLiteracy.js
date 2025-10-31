import React, { useEffect, useState } from "react";
import "../App.css";

// Import your literacy components
import ContentViewer from "../components/Literacy/ContentViewer";
import DashboardLit from "../components/Literacy/DashboardLit";
import ProgressBar from "../components/Literacy/ProgressBar";
import Quiz from "../components/Literacy/Quiz";
import TopicCard from "../components/Literacy/TopicCard";

// Import API helpers
import { getContent, getUserProgress } from "../services/api";

function FinancialLiteracy() {
  const [content, setContent] = useState([]);
  const [progress, setProgress] = useState(null);
  const [selectedTopicId, setSelectedTopicId] = useState(null);
  const userId = "USER123"; // 🔹 Replace with actual logged-in user ID later

  useEffect(() => {
    // Fetch literacy content
    getContent("Beginner")
      .then((res) => {
        console.log("Content loaded:", res.data);
        setContent(res.data);

        // Optionally, auto-select the first topic
        if (res.data.length > 0) {
          setSelectedTopicId(res.data[0]._id);
        }
      })
      .catch((err) => console.error("Error loading content:", err));

    // Fetch user progress
    getUserProgress(userId)
      .then((res) => {
        console.log("Progress loaded:", res.data);
        setProgress(res.data);
      })
      .catch((err) => console.error("Error loading progress:", err));
  }, []);

  return (
    <div className="App">
      <h1>📚 Financial Literacy Resources</h1>
      <p>Boost your financial knowledge with structured learning modules!</p>

      {/* Show progress bar */}
      {progress && <ProgressBar progress={progress} />}

      {/* Show dashboard with topics */}
      <DashboardLit>
        {content.map((item) => (
          <TopicCard
            key={item._id}
            topic={item}
            onSelect={() => setSelectedTopicId(item._id)}
            isSelected={selectedTopicId === item._id}
          />
        ))}
      </DashboardLit>

      {/* Show content viewer for selected topic */}
      {selectedTopicId && (
        <ContentViewer
          content={content.find((c) => c._id === selectedTopicId)}
        />
      )}

      {/* Show quiz for selected topic */}
      {selectedTopicId && <Quiz topicId={selectedTopicId} />}
    </div>
  );
}

export default FinancialLiteracy;
