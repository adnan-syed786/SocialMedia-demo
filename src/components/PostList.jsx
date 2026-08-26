import React, { useContext } from "react";
import Post from "./Post";
import { PostList as PostListData } from "../store/PostListContext";
import WelcomeMessage from "./WelcomeMessage";

const PostList = () => {
  const { postList, addPosts } = useContext(PostListData);
  const handleGetPostClick = () => {
    fetch("https://dummyjson.com/posts")
      .then((res) => res.json())
      .then(data=>{
        addPosts(data.posts)
      })

  };
  return (
    <>
      {postList.length === 0 && (
        <WelcomeMessage onGetPostClick={handleGetPostClick} />
      )}
      {postList.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </>
  );
};

export default PostList;
