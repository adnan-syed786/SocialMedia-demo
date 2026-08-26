import React, { useContext } from "react";
import { AiFillDelete } from "react-icons/ai";update 
import {PostList} from "../store/Post-List-store";


const Post = ({ post }) => {
  const { deletePost } = useContext(PostList);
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
            {post.tags.map((tag) => (
              <span key={tag} className="badge text-bg-primary me-1">
                {tag}
              </span>
            ))}
          </div>
          <div className="alert alert-success reactions" role="alert">
            This post has been reacted by {post.reactions} people.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Post;
