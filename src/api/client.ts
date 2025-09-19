import axios from 'axios';

const baseURL = process.env.REACT_APP_API_BASE || 'http://localhost:8000';

const client = axios.create({
    baseURL,
    withCredentials: false,
    timeout: 15000,
});

// Simple response error unwrap
client.interceptors.response.use(
    (res) => res,
    (err) => {
        if (err.response) {
            // You can standardize errors here
            throw err.response.data ?? err;
        }
        throw err;
    }
);

export default client;