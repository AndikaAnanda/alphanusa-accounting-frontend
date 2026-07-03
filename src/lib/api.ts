import axios from 'axios';
import { env } from '$env/dynamic/public';

export const api = axios.create({
	baseURL: env.PUBLIC_API_BASE_URL ?? 'http://localhost:3000/api',
	headers: {
		'Content-Type': 'application/json'
	}
});

api.interceptors.request.use((config) => {
	return config;
});

api.interceptors.response.use(
	(response) => response,
	(error) => {
		return Promise.reject(error);
	}
);
