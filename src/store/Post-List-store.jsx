import { useReducer } from "react";
import { PostList } from "./PostListContext";

const postListReducer = (currPostList, action) => {
  let newPostList = currPostList;
  if (action.type === "DELETE_POST") {
    newPostList = currPostList.filter(
      (post) => post.id !== action.payload.postId,
    );
  } else if (action.type === "ADD_POSTS") {
   newPostList=action.payload.posts;
  }else if (action.type === "ADD_POST")
    {newPostList = [action.payload, ...currPostList];
  }
  return newPostList;
};

//given children wrap with the post
//listProvider and nothing to do
const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(
    postListReducer,
    [],
  );

  const addPost = (userId, postTitle, postBody, reactions, tags) => {
    dispatchPostList({
      type: "ADD_POST",
      payload: {
        id: Date.now(),
        title: postTitle,
        body: postBody,
        reactions,
        userId,
        tags,
      },
    });
  };

  //when multiple post come from api at once
   const addPosts = (posts) => {
    dispatchPostList({
      type: "ADD_POSTS",
      payload: {
        posts,
      },
    });
  };

  const deletePost = (postId) => {
    dispatchPostList({
      type: "DELETE_POST",
      payload: {
        postId,
      },
    });
  };

  return (
    <PostList.Provider value={{ postList, addPost,addPosts,deletePost }}>
      {children}
    </PostList.Provider>
  );
};


export default PostListProvider;
