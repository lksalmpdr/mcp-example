import axios from 'axios';

/**
 * @typedef {Object} User
 * @property {number} id
 * @property {string} name
 * @property {string} email
 */

/**
 * @param {string} baseURL
 * @returns {Promise<User[]>}
 */
export async function getUsers(baseURL) {
    try {
        const response = await axios.get(`${baseURL}/users`);
        return response.data;
    } catch (error) {
        console.error(`Erro ao buscar usuários em ${baseURL}/users`, error);
        throw error;
    }
}

export async function createUser(baseURL, user) {
    try {
        const response = await axios.post(`${baseURL}/users`, user, {
            headers: {
                'Content-Type': 'application/json',
            },
        });
        return response.data;
    } catch (error) {
        console.error('Erro ao criar usuário em ${baseURL}/users', error);
        throw error;
    }
}
