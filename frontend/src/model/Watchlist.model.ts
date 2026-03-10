import type { Video } from './Video.model';

export interface WatchlistItem {
    id: number;
    userId: number;
    videoId: number;
    addedAt: string;
    video: Video;
}
