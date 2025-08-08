import React, { useState, useEffect } from "react";
import { getUsers } from "../services/userService";
import UserAccessRow from "./UserAccessRow";
import { userAccessTableHeaders } from "../services/UserAccessHeader";
import '../styles/UserAccessTable.css'


const UserAccessTable = () => {
    const [users, setUsers] = useState([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState(null);


    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getUsers();
                setUsers(data);
            }
            catch (err) {
                setError("Failed to Fetch Users")
                console.error("Error fetching Users:", err);
            }
            finally{
                setLoading(false);
            }
        }
        fetchData();
    }, [])

    if (loading)
        return (
            <div className="loading">
                Loading...
            </div>)


    if (error)
        return (
            <div className="error">
                {error}
            </div>
        )

    return (
         <section className="user-access-container">
               <h2 className="table-title">User Access Info</h2>
               <div className="table-wrapper">
                <table className="user-table">
                    <thead className="bg-gray-100 text-left font-semibold">
                        <tr>
                            {userAccessTableHeaders.map((header,index) => (
                                <th key={index}>
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody> 
                       {users.map((user,index) => (
                           <UserAccessRow key={user.username || index } user={user}/>
                       ))}
                    </tbody>
                </table>

               </div>
         </section>
    )
}
export default UserAccessTable;

