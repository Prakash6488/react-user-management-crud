// import axios from "axios";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Create = () => {
//   const [values, setValues] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     website: "",
//   });

//   const navigate = useNavigate();

//   const handleSubmit = (event) => {
//     event.preventDefault();

//     axios
//       .post("http://localhost:3000/users", values)
//       .then((res) => {
//         console.log(res);
//         navigate("/");
//       })
//       .catch((error) => {
//         console.log(error);
//       });
//   };
//   return (
//     <>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           id="name"
//           name="name"
//           placeholder="Enter Name"
//           onChange={(e) => setValues({ ...values, name: e.target.value })}
//         />
//         <input
//           type="email"
//           id="email"
//           name="email"
//           placeholder="Enter Email"
//           onChange={(e) => setValues({ ...values, email: e.target.value })}
//         />
//         <input
//           type="phone"
//           id="phone"
//           name="phone"
//           placeholder="Enter Phone"
//           onChange={(e) => setValues({ ...values, phone: e.target.value })}
//         />
//         <input
//           type="text"
//           id="name"
//           name="website"
//           placeholder="Enter Website"
//           onChange={(e) => setValues({ ...values, website: e.target.value })}
//         />
//         <button type="submit">Submit</button>
//       </form>
//     </>
//   );
// };

// export default Create;

// ---------------------------new css---------------------

import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";


const Create = () => {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    website: "",
  });

  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();

    axios
      .post("http://localhost:3000/users", values)
      .then((res) => {
        console.log(res);
        navigate("/");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <div className="form-header">
          <h1>Create New User</h1>
          <p>Add a new user to your management system.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              required
              onChange={(e) => setValues({ ...values, name: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
              onChange={(e) => setValues({ ...values, email: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              placeholder="Enter your phone number"
              required
              onChange={(e) => setValues({ ...values, phone: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Website</label>
            <input
              type="text"
              placeholder="Enter your website"
              required
              onChange={(e) =>
                setValues({ ...values, website: e.target.value })
              }
            />
          </div>

          <button type="submit" className="submit-btn">
            Create User
          </button>

          <Link to="/" className="back-btn">
            Back to Users
          </Link>
        </form>
      </div>
    </div>
  );
};

export default Create;
