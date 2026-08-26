import React, { useContext } from "react";
import { AiFillDelete } from "react-icons/ai";
import {PostList} from "../store/PostListContext";


const Post = ({ post }) => {
  const { deletePost } = useContext(PostList);
  const tags = Array.isArray(post.tags) ? post.tags : [];
  const reactionCount =
    typeof post.reactions === "object" && post.reactions !== null
      ? post.reactions.likes
      : post.reactions;

  return (
    <div className="post-card">
      <div className="card" style={{ width: "18rem" }}>
        <div className="card-body">
          <h5 className="card-title">
            {post.title}
            <span
             className=" btn position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              onClick={() => deletePost(post.id)}>
            <AiFillDelete />
          </span>
          </h5>
          <p className="card-text">{post.body}</p>
          <div className="mb-2">
            {tags.map((tag) => (
              <span key={tag} className="badge text-bg-primary me-1">
                {tag}
              </span>
            ))}
          </div>
          <div className="alert alert-success reactions" role="alert">
            This post has been liked by {reactionCount ?? 0} people.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Post;
