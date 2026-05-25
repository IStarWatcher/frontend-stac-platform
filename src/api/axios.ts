import axios, { type AxiosRequestConfig, type AxiosResponse } from 'axios';  

export const axiosInstance = axios.create({
  baseURL: 'http://localhost:8000', 
});

export const stac = <T>(config: AxiosRequestConfig): Promise<T> => axiosInstance({ ...config }).then((response: AxiosResponse<T>) => response.data)