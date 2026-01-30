import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css'; // Ensure we can use styles if needed, though mostly inherited

const UserList = () => {
    const [listOfUser, setListOfUser] = useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get('https://jsonplaceholder.typicode.com/users');
                setListOfUser(response.data);
            } catch (error) {
                console.error("Error fetching users:", error);
            }
        };

        fetchUsers();
    }, []);

    return (
        <div className="user-grid">
            {listOfUser.map(user => (
                <div key={user.id} className="user-card">
                    <div className="card-header">
                        <h3>{user.name}</h3>
                        <span className="username">@{user.username}</span>
                    </div>
                    <div className="card-body">
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Phone:</strong> {user.phone}</p>
                        <p><strong>Website:</strong> {user.website}</p>
                        <p><strong>Company:</strong> {user.company.name}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default UserList;
