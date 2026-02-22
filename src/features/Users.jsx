import { useState } from 'react';
import { useCreateUserMutation, useDeleteUserMutation, useGetUsersQuery, useUpdateUserMutation } from '../services/userApi';
import { useNavigate } from 'react-router-dom';

const Users = () => {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [editingUser, setEditingUser] = useState(null);

    const { data: users, isLoading } = useGetUsersQuery();
    const [createUser] = useCreateUserMutation();
    const [updateUser] = useUpdateUserMutation();
    const [deleteUser] = useDeleteUserMutation();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingUser) {
                await updateUser({ ...editingUser, name }).unwrap();
                navigate("/congratulations", {
                    state: { message: "User updated successfully ✅" },
                });
                setEditingUser(null);
            } else {
                await createUser({ name }).unwrap();
                navigate("/congratulations", {
                    state: { message: "User created successfully 🎉" },
                });
            }

            setName("");
        } catch (error) {
            console.error("Error:", error);
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteUser(id).unwrap();
            navigate("/congratulations", {
                state: { message: "User deleted successfully 🗑️" },
            });
        } catch (error) {
            console.error("Delete failed:", error);
        }
    };

    if (isLoading) return <p className="text-center mt-10">Loading...</p>;

    return (
        <div className="max-w-xl mx-auto mt-10 bg-white p-6 shadow rounded">
            <h2 className="text-xl font-bold mb-4 text-center">
                RTK Query CRUD
            </h2>

            <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
                <input
                    type="text"
                    className="border p-2 rounded w-full"
                    placeholder="Enter name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <button className="bg-blue-500 text-white px-4 rounded">
                    {editingUser ? "Update" : "Add"}
                </button>
            </form>

            <ul>
                {users?.map((user) => (
                    <li
                        key={user.id}
                        className="flex justify-between items-center border-b py-2"
                    >
                        <span>{user.name}</span>
                        <div className="flex gap-2">
                            <button
                                onClick={() => {
                                    setEditingUser(user);
                                    setName(user.name);
                                }}
                                className="bg-yellow-400 px-2 py-1 rounded text-sm"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => handleDelete(user.id)}
                                className="bg-red-500 text-white px-2 py-1 rounded text-sm"
                            >
                                Delete
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Users;


// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   useGetUsersQuery,
//   useCreateUserMutation,
//   useUpdateUserMutation,
//   useDeleteUserMutation,
// } from "../services/userApi";

// export default function Users() {
//   const navigate = useNavigate();

//   const { data: users = [], isLoading } = useGetUsersQuery();

//   const [createUser] = useCreateUserMutation();
//   const [updateUser] = useUpdateUserMutation();
//   const [deleteUser] = useDeleteUserMutation();

//   const [name, setName] = useState("");
//   const [editingUser, setEditingUser] = useState(null);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       if (editingUser) {
//         await updateUser({ ...editingUser, name }).unwrap();
//         navigate("/congratulations", {
//           state: { message: "User updated successfully ✅" },
//         });
//       } else {
//         await createUser({ name }).unwrap();
//         navigate("/congratulations", {
//           state: { message: "User created successfully 🎉" },
//         });
//       }

//       setName("");
//       setEditingUser(null);
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   const handleDelete = async (id) => {
//     try {
//       await deleteUser(id).unwrap();
//       navigate("/congratulations", {
//         state: { message: "User deleted successfully 🗑️" },
//       });
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   if (isLoading) return <p>Loading...</p>;

//   return (
//     <div className="max-w-xl mx-auto bg-white p-6 shadow rounded">
//       <h2 className="text-xl font-bold mb-4 text-center">
//         RTK Query CRUD
//       </h2>

//       <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
//         <input
//           className="border p-2 rounded w-full"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           placeholder="Enter name"
//         />
//         <button className="bg-blue-500 text-white px-4 rounded">
//           {editingUser ? "Update" : "Add"}
//         </button>
//       </form>

//       <ul>
//         {users.map((user) => (
//           <li
//             key={user.id}
//             className="flex justify-between border-b py-2"
//           >
//             <span>{user.name}</span>

//             <div className="flex gap-2">
//               <button
//                 onClick={() => {
//                   setEditingUser(user);
//                   setName(user.name);
//                 }}
//                 className="bg-yellow-400 px-2 py-1 rounded text-sm"
//               >
//                 Edit
//               </button>

//               <button
//                 onClick={() => handleDelete(user.id)}
//                 className="bg-red-500 text-white px-2 py-1 rounded text-sm"
//               >
//                 Delete
//               </button>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }