import URL_BACKEND from "../config/urlConfig.js";

const url = URL_BACKEND;
export const getUsers = () => {
    return fetch(`${url}/users`)
        .then(response => response.json())
        .catch(error => console.error('Error fetching users:', error));
};

export const createUser = (user) => {
    return fetch(`${url}/users`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(user),
    })
        .then(response => response.json())
        .catch(error => console.error('Error creating user:', error));
};

export const updateUser = (id, user) => {
    return fetch(`${url}/users/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(user),
    })
        .then(response => response.json())
        .catch(error => console.error('Error updating user:', error));
};

export const deleteUser = (id) => {
    return fetch(`${url}/users/${id}`, {
        method: 'DELETE',
    })
        .then(response => response.json())
        .catch(error => console.error('Error deleting user:', error));
};