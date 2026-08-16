import React from "react";

const Post = ({ post }) => {
  return (
    <div className="post-card">
      <div className="card" style={{ width: "18rem" }}>
        <div className="card-body">
          <h5 className="card-title">
            {post.title}
            <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {post.reactions}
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
        </div>
      </div>
    </div>
  );
};

export default Post;
