import { useParams } from "react-router-dom";
import { posts } from "../data/posts";
import CommentSection from "../components/CommentSection";

const BlogPost = () => {
  const { id } = useParams();

  // Find blog by ID
  const post = posts.find((p) => p.id === id);

  if (!post) return <p className="p-6">Post not found</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <img src={post.image} alt={post.title} className="w-full rounded mb-4" />

      <h1 className="text-3xl font-bold">{post.title}</h1>
      <p className="text-gray-500 mb-4">{post.date}</p>

      <p className="leading-relaxed">{post.content}</p>

      {/* Comments belong to the blog page */}
      <CommentSection />
    </div>
  );
};

export default BlogPost;
