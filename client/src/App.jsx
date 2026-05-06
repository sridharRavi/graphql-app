import { useState } from 'react'
import './App.css'
import {gql} from "@apollo/client";
import { useQuery, useMutation} from "@apollo/client/react"

const GET_USERS = gql`
query GetUsers {
    getUsers {
      id
      name
      age
      isMarried
    }
  }
`;

const GET_USER_BY_ID = gql`
query GetUserById($id: ID!) {
    getUserById(id: $id) {
      name
      age
    }
  }
`;

const CREATE_USER = gql`
mutation CreateUser($name: String!, $age: Int!, $isMarried: Boolean!)
{
  createUser(name: $name, age: $age, isMarried: $isMarried) {
    name
  }
}
`


function App() {
  const [newUser, setNewUser] = useState({});
  const {data: getUsersData, error: getUsersError, loading: getUsersLoading} = useQuery(GET_USERS);
  const {data: getUserByIdData, error: getUserByIdError, loading: getUserByIdLoading} = 
  useQuery(GET_USER_BY_ID, {
    variables: {id: "2"},
  });
  const [createUser] = useMutation(CREATE_USER)

  if (getUsersLoading) return <p>loading...</p>;
  if (getUsersError) return <p>Error : {getUsersError.message}</p>;

  const handleCreateUser = () => {
    console.log(newUser)
    createUser({
      variables: {
        name: newUser.name,
        age: Number(newUser.age),
        isMarried: false
      }
    })
  }
  return (
    <>
    <div>
      <input placeholder='Name...' 
      onChange={(e) => setNewUser((prev)=> ({...prev, name: e.target.value}))}
      />
      <input placeholder='Age...' 
      type="number"
      onChange={(e) => setNewUser((prev)=> ({...prev, age: e.target.value}))}
      />
      <button onClick={handleCreateUser}>Create User</button>
    </div>
    <h1>users</h1>
    <div>
      {getUserByIdLoading ? <p>Loading...</p> : (
        <>
      <h1>Chosen user</h1>
      <p>{getUserByIdData.getUserById.name}</p>
      <p>{getUserByIdData.getUserById.age}</p>
      </>
      )
      }
      
    </div>
    <h1>User List</h1>
    <div>
      {getUsersData.getUsers.map((user) => (
        <div key={user.id}>
          <p>name: {user.name}</p>
          <p>age: {user.age}</p>
          <p>is the user married: {user.isMarried ? "Yes" : "No"}</p>
        </div>
      ))}

    </div>
    </>
  );
}

export default App
