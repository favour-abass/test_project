import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CommentNotFound from "../components/CommentNotFound";

const SinglesPostComments = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setComments(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="px-10 flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (comments.length === 0) {
    return <CommentNotFound />;
  }

  return (
    <div>
      <h2>Comments</h2>
      {comments.map((comment) => (
        <div
          key={comment.id}
          style={{
            marginBottom: "1rem",
            padding: "1rem",
            border: "1px solid #ccc",
          }}
        >
          <h3>{comment.name}</h3>
          <p>
            <strong>Email:</strong> {comment.email}
          </p>
          <p>{comment.body}</p>
        </div>
      ))}
    </div>
  );
};

export default SinglesPostComments;
