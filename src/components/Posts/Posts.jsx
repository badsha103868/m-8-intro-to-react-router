import React from 'react';
import { useLoaderData } from 'react-router';
import Post from '../Post/Post';

const Posts = () => {
  const post = useLoaderData()
  



  return (
    <div>
      <h3> This is post : {post.length}</h3>
     <div>
       {
        post.map(postData =><Post key = {postData.id} postData= {postData}></Post>)
      }
     </div>
    </div>
  );
};

export default Posts;