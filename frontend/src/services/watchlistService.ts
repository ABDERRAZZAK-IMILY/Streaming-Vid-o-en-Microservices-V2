import api from './api';
import type { WatchlistItem } from '../model/Watchlist.model';

export const addToWatchlist = async (userId: number, videoId: number): Promise<WatchlistItem> => {
    const response = await api.post<WatchlistItem>('/watchlist', null, {
        params: { userId, videoId },
    });
    return response.data;
};

export const removeFromWatchlist = async (userId: number, videoId: number): Promise<void> => {
    await api.delete('/watchlist', {
        params: { userId, videoId },
    });
};

export const getUserWatchlist = async (userId: number): Promise<WatchlistItem[]> => {
    const response = await api.get<WatchlistItem[]>(`/watchlist/${userId}`);
    return response.data;
};
