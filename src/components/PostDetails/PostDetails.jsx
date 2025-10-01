import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';

const PostDetails = () => {
  const post = useLoaderData()
  console.log(post)
  const {title,body} = post;

  //  useNavigate
  const navigate = useNavigate();

  //  ata aro ak vabe kora jai sheta holo onclick ar modde direct funcition likhe -1 dite hobe navigate ar modde
  // const handleNavigate =() =>{
  //   navigate('/posts')
  // }
  
  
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
      <button onClick={() => navigate(-1)}>Go Back</button>
    </div>
  );
};

export default PostDetails;