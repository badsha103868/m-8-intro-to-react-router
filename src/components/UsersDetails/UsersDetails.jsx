import React from 'react';
import { useLoaderData } from 'react-router';

const UsersDetails = () => {
  // load korar por akhane use korte hove
  const user = useLoaderData();
  // console.log(user)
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