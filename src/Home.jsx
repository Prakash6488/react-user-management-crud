// import axios from "axios"
// import { useEffect, useState } from "react"
// import { Link } from "react-router-dom"

// // ------------------------------------------------------API---------------------------------------------------------------

// const Home = () => {
//     let [users, setUsers] = useState([])
//     let [loading, setLoading] = useState(true)

//     const getUsers = async () => {
//         try {
//             let response = await axios.get("http://localhost:3000/users");
//             console.log(response.data);
//             setUsers(response.data)

//         } catch (error) {
//             console.log("Error:", error);

//         } finally {
//             setLoading(false);
//         }
//     };
//     useEffect(() => {
//         getUsers();
//     }, [])

//     if (loading) {
//         return <h2>Loading......</h2>
//     }

//     const handleDelete = (id) => {
//         const confirm = window.confirm("would you like to delete?");
//         if (confirm) {
//             axios.delete('http://localhost:3000/users/' + id)
//                 .then(res => {
//                     // location.reload();
//                     getUsers();
//                 }).catch(err => console.log(err));
//         }
//     }

//     return (
//         <>
//             <div>
//                 <h1>User List</h1>
//                 <p>Manage all registered users</p>
//             </div>
//             <Link to="/create">Add <span>+</span></Link>

//             <table border={1} cellPadding="10px">
//                 <thead>
//                     <tr>
//                         <th>ID</th>
//                         <th>Name</th>
//                         <th>Email</th>
//                         <th>Phone</th>
//                         <th>Website</th>
//                         <th>Action</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {
//                         users.map((user) => (
//                             <tr key={user.id}>
//                                 <td>{user.id}</td>
//                                 <td>{user.name}</td>
//                                 <td>{user.email}</td>
//                                 <td>{user.phone}</td>
//                                 <td>{user.website}</td>
//                                 <td>
//                                  <Link to={`/update/${user.id}`}>
//                                     <button>Edit</button>
//                                        </Link>

//                                     <Link to={`/read/${user.id}`}>
//                                         <button>Read</button>
//                                          </Link>
//                                     <button onClick={() => handleDelete(user.id)}>Delete</button>

//                                 </td>
//                             </tr>

//                         ))
//                     }
//                 </tbody>
//             </table>

//         </>
//     )
// }
// export default Home

// ----------------------new css---------------------

import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";


const Home = () => {
  let [users, setUsers] = useState([]);
  let [loading, setLoading] = useState(true);

  const getUsers = async () => {
    try {
      let response = await axios.get("http://localhost:3000/users");
      setUsers(response.data);
    } catch (error) {
      console.log("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Would you like to delete?");

    if (confirmDelete) {
      axios
        .delete("http://localhost:3000/users/" + id)
        .then(() => {
          getUsers();
        })
        .catch((err) => console.log(err));
    }
  };

  if (loading) {
    return <h2 className="loading">Loading......</h2>;
  }

  return (
    <div className="home-page">
      <div className="home-header">
        <div>
          <h1>User Management</h1>
          <p>Manage all your registered users in one place.</p>
        </div>

        <Link to="/create" className="add-btn">
          + Add New User
        </Link>
      </div>

      <div className="table-card">
        <div className="table-heading">
          <h2>All Users</h2>
          <span>{users.length} Users</span>
        </div>

        <div className="table-responsive">
          <table className="user-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Website</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td className="user-name">{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.website}</td>

                  <td>
                    <div className="action-buttons">
                       <Link to={`/update/${user.id}`}>
                                    <button>Edit</button>
                                       </Link>

                      <Link to={`/read/${user.id}`} className="read-btn">
                        Read
                      </Link>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(user.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {users.length === 0 && (
            <p className="no-users">No users found. Add your first user!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
