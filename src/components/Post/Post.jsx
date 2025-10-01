import React from 'react';
import { Link, useNavigate } from 'react-router';

const Post = ({postData}) => {
  // console.log(postData)

  // useNavigate use for button click handler
   const navigate = useNavigate();
  
  // destructuring 
  const {title, id, body} = postData
    const postStyle = {
    border: '2px solid yellow',
    borderRadius : '20px',
    padding:'10px',
    margin: '10px'
  }
  
  // onclick handle function
  const handleNavigate =()=>{
      // navigate('/laptops')
      // jodi details button click korle oi id ar details dekhte cai tahola vitore `` use kore path dita hobe

       navigate(`/posts/${id}`)
  }


  return (
    <div  style={postStyle}>
      <h2>{title}</h2>
      <p>{body}</p>
      <Link to={`/posts/${id}`}>
      <button>Show details</button>
      </Link>

      {/* details dekhanor jonno new akta details components banate hobe */}

     {/* onclick handle ar maddome details dekha */}
      <button onClick={handleNavigate}>Details of: {id}</button>
    </div>
  );
};

export default Post;