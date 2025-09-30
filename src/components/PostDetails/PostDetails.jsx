import React from 'react';
import { useLoaderData } from 'react-router';

const PostDetails = () => {
  const post = useLoaderData()
  console.log(post)
  const {title,body} = post;
  
  
    const postStyle = {
    border: '2px solid yellow',
    borderRadius : '20px',
    padding:'10px',
    margin: '10px'
  }


  return (
    <div style={postStyle}>
      <h3>Post Details Here</h3>
      <h2> {title}</h2>
      <p> {body}</p>
    </div>
  );
};

export default PostDetails;