import api from './api';
import type { Video } from '../model/Video.model';

export const createVideo = async (video: Omit<Video, 'id'>): Promise<Video> => {
    const response = await api.post<Video>('/videos', video);
    return response.data;
};

export const getAllVideos = async (): Promise<Video[]> => {
    const response = await api.get<Video[]>('/videos');
    return response.data;
};

export const getVideoById = async (id: number): Promise<Video> => {
    const response = await api.get<Video>(`/videos/${id}`);
    return response.data;
};

export const searchVideos = async (title: string): Promise<Video[]> => {
    const response = await api.get<Video[]>('/videos/search', {
        params: { title },
    });
    return response.data;
};

export const getVideosByType = async (type: string): Promise<Video[]> => {
    const response = await api.get<Video[]>(`/videos/type/${type}`);
    return response.data;
};

export const getVideosByCategory = async (category: string): Promise<Video[]> => {
    const response = await api.get<Video[]>(`/videos/category/${category}`);
    return response.data;
};