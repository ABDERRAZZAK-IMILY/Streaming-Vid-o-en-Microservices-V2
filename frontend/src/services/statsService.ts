import api from './api';
import type { WatchStats } from '../model/WatchStats.model';

export const getUserStats = async (userId: number): Promise<WatchStats> => {
    const response = await api.get<WatchStats>(`/stats/${userId}`);
    return response.data;
};
