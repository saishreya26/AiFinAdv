import React from "react";
import { Link } from "react-router-dom";

const TopicCard = ({ topic, completed }) => {
  return (
    <div className="p-4 border rounded-xl shadow-md hover:shadow-lg transition">
      <h2 className="text-xl font-semibold">{topic.title}</h2>
      <p className="text-sm text-gray-600">{topic.description}</p>
      <p className="text-xs mt-2">Difficulty: {topic.difficulty}</p>

      {completed && <p className="text-green-600 font-bold mt-2">✅ Completed</p>}

      {/* Pass topic ID as query param instead of dynamic route */}
      <Link
      to={`/content/${topic._id}`}
      className="inline-block mt-3 px-4 py-2 bg-blue-500 text-white rounded-lg">
      Start Learning
    </Link>

    </div>
  );
};

export default TopicCard;
