import React from 'react';
import { Link } from 'react-router';

const Post = ({postData}) => {
  // console.log(postData)
  
  // destructuring 
  const {title, id, body} = postData
    const postStyle = {
    border: '2px solid yellow',
    borderRadius : '20px',
    padding:'10px',
    margin: '10px'
  }

  return (
    <div  style={postStyle}>
      <h2>{title}</h2>
      <p>{body}</p>
      <Link to={`/posts/${id}`}>
      <button>Show details</button>
      </Link>

      {/* details dekhanor jonno new akta details components banate hobe */}


      
    </div>
  );
};

export default Post;