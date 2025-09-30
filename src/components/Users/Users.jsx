import React from 'react';
import { useLoaderData } from 'react-router';
import User from '../User/User';

const Users = () => {
  // load data

  const users = useLoaderData();
  // console.log(users)


  return (
    <div>
      <h3>Hi i am users</h3>
      {
        users.map(user => <User key={user.id} user={user}></User>)
      }
    </div>
  );
};

export default Users;