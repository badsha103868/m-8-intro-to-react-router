import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const UsersDetails = () => {
  // load korar por akhane use korte hove
  const user = useLoaderData();
  // console.log(user)
  
  // useParams holo kono component ami ar vitor kon id te asi sheta dekta use kora hoi

  // const params = useParams();
  // console.log(params.userId)

  // atar aro ak vabe kora jai direct destructuring kore

  const {userId} = useParams()
  console.log(userId);




  




const {website , name} = user;

  return (
    <div>
      <h3>User Details Here</h3>
      <h5>Name: {name}</h5>
      <p>Website: {website}</p>
    </div>
  );
};

export default UsersDetails;