// import axios from "axios";
// import { useEffect, useState } from "react";
// import { Link, useNavigate, useParams } from "react-router-dom";

// function Update() {
//   let [values, setValues] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     website: "",
//   });

//   const { id } = useParams();
//   const navigate = useNavigate();
//   const getUsers = async () => {
//     try {
//       let response = await axios.get(`http://localhost:3000/users/${id}`);
//       console.log(response.data);
//       setValues(response.data);
//     } catch (error) {
//       console.log("Error:", error);
//     }
//   };
//   useEffect(() => {
//     getUsers()
//   }, [id])

//   const handleEdit = async (e) => {
//     e.preventDefault()

//     try {
//       await axios.put(`http://localhost:3000/users/${id}`, values);

//       alert("User Updated Successfully!");
//       navigate("/");
//     } catch (error) {
//       console.log("Error:", error);
//     }
//   };

//   return (
//     <>
//       <form onSubmit={handleEdit}>
//         <label>Name</label>
//         <input
//           type="text"
//           id="name"
//           name="name"
//           placeholder="Enter Name"
//           Value={values.name}
//           onChange={(e) => setValues({ ...values, name: e.target.value })}
//         /><br></br>

//         <label>Email</label>
//         <input
//           type="email"
//           id="email"
//           name="email"
//           placeholder="Enter email"
//           Value={values.email}
//           onChange={(e) =>
//             setValues({
//               ...values,
//               email: e.target.value,
//             })
//           }
//         /><br></br>
//         <label>Phone</label>
//         <input
//           type="text"
//           id="phone"
//           name="phone"
//           placeholder="Enter phone number"
//           Value={values.phone}
//           onChange={(e) =>
//             setValues({
//               ...values,
//               phone: e.target.value,
//             })
//           }
//         /><br></br>
//         <label>Website</label>
//         <input
//           type="text"
//           id="website"
//           name="website"
//           placeholder="Enter website"
//           Value={values.website}
//           onChange={(e) =>
//             setValues({
//               ...values,
//               website: e.target.value,
//             })
//           }
//         /><br></br>

//         <button type="submit">Submit</button><br></br>
//         <Link to="/">Back</Link>
//       </form>
//     </>
//   );
// }
// export default Update;

// -------------------------------new css------------------------------

import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";


function Update() {
  let [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    website: "",
  });

  const { id } = useParams();
  const navigate = useNavigate();

  const getUsers = async () => {
    try {
      let response = await axios.get(`http://localhost:3000/users/${id}`);
      setValues(response.data);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  useEffect(() => {
    getUsers();
  }, [id]);

  const handleEdit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`http://localhost:3000/users/${id}`, values);

      alert("User Updated Successfully!");
      navigate("/");
    } catch (error) {
      console.log("Error:", error);
    }
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <div className="form-header">
          <h1>Update User</h1>
          <p>Edit the user information below.</p>
        </div>

        <form onSubmit={handleEdit}>
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter Name"
              value={values.name}
              onChange={(e) => setValues({ ...values, name: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter Email"
              value={values.email}
              onChange={(e) => setValues({ ...values, email: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="text"
              placeholder="Enter Phone"
              value={values.phone}
              onChange={(e) => setValues({ ...values, phone: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Website</label>
            <input
              type="text"
              placeholder="Enter Website"
              value={values.website}
              onChange={(e) =>
                setValues({ ...values, website: e.target.value })
              }
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            Update User
          </button>

          <Link to="/" className="back-btn">
            Back to Users
          </Link>
        </form>
      </div>
    </div>
  );
}

export default Update;
