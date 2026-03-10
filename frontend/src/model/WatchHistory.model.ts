import type { Video } from './Video.model';

export interface WatchHistoryItem {
    id: number;
    userId: number;
    videoId: number;
    watchedAt: string;
    progressTime: number;
    completed: boolean;
    video: Video;
}
