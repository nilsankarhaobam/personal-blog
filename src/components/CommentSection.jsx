import { useState } from "react";

const CommentSection = () => {
  const [comments, setComments] = useState([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Add new comment to local state
    setComments([...comments, { name, message }]);
    setName("");
    setMessage("");
  };

  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold mb-4">Comments</h3>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full border p-2 rounded"
        />

        <textarea
          placeholder="Your comment"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          className="w-full border p-2 rounded"
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Add Comment
        </button>
      </form>

      {/* Display comments */}
      <div className="mt-6 space-y-3">
        {comments.map((c, index) => (
          <div key={index} className="border p-3 rounded">
            <p className="font-semibold">{c.name}</p>
            <p>{c.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentSection;
