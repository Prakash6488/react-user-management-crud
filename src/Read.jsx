// import axios from "axios"
// import { useEffect, useState } from "react"
// import { Link, useParams } from "react-router-dom"

// const Read =()=>{
//     let [data,setData] = useState({})
//     let {id} = useParams()

//     useEffect(() => {
//         axios.get(`http://localhost:3000/users/${id}`)
//         .then(res => setData(res.data))
//         .catch(err => console.log(err))
//     },[])
//     return (
//         <>
//         <h1>Read Component ID is : {id}</h1>
//         <h3>Details of User</h3>
//         <p>Personal Information</p>

//         <div>
//             <span>Name</span>
//             <strong>{data.name}</strong>
//         </div>

//          <div>
//             <span>Name</span>
//             <strong>{data.email}</strong>
//         </div>

//          <div>
//             <span>Name</span>
//             <strong>{data.phone}</strong>
//         </div>

//          <div>
//             <span>Name</span>
//             <strong>{data.website}</strong>
//         </div> <br></br>
//         <Link to="/">Back to Users</Link>
//         </>
//     )
// }

// export default Read

// -----------------------------new css-------------------

import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";


const Read = () => {
  let [data, setData] = useState({});
  let { id } = useParams();

  useEffect(() => {
    axios
      .get(`http://localhost:3000/users/${id}`)
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  return (
    <div className="read-page">
      <div className="read-card">
        <div className="read-header">
          <div className="profile-icon">
            {data.name ? data.name.charAt(0).toUpperCase() : "U"}
          </div>

          <h1>{data.name || "User Details"}</h1>
          <p>User ID: {id}</p>
        </div>

        <div className="details-section">
          <h2>Personal Information</h2>

          <div className="detail-row">
            <span>Name</span>
            <strong>{data.name}</strong>
          </div>

          <div className="detail-row">
            <span>Email Address</span>
            <strong>{data.email}</strong>
          </div>

          <div className="detail-row">
            <span>Phone Number</span>
            <strong>{data.phone}</strong>
          </div>

          <div className="detail-row">
            <span>Website</span>
            <strong>{data.website}</strong>
          </div>
        </div>

        <Link to="/" className="back-btn read-back">
          Back to Users
        </Link>
      </div>
    </div>
  );
};

export default Read;


