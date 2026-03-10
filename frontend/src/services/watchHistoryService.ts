import api from './api';
import type { WatchHistoryItem } from '../model/WatchHistory.model';

export const recordWatch = async (dto: Omit<WatchHistoryItem, 'id' | 'watchedAt' | 'video'>): Promise<WatchHistoryItem> => {
    const response = await api.post<WatchHistoryItem>('/history', dto);
    return response.data;
};

export const getUserHistory = async (userId: number): Promise<WatchHistoryItem[]> => {
    const response = await api.get<WatchHistoryItem[]>(`/history/${userId}`);
    return response.data;
};
