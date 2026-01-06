import { Link } from "react-router-dom";

const BlogCard = ({ post }) => {
  return (
    <div className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition">
      <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />

      <div className="p-4">
        <h2 className="text-xl font-semibold">{post.title}</h2>
        <p className="text-sm text-gray-500">{post.date}</p>

        <Link
          to={`/post/${post.id}`}
          className="inline-block mt-3 text-blue-600 hover:underline"
        >
          Read More →
        </Link>
      </div>
    </div>
  );
};

export default BlogCard;
