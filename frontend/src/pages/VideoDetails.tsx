import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { getVideoById } from '../services/videoService';
import { getUserWatchlist, addToWatchlist, removeFromWatchlist } from '../services/watchlistService';
import { recordWatch } from '../services/watchHistoryService';
import type { Video } from '../model/Video.model';
import swal from "sweetalert";

export default function VideoDetails() {
    const { id } = useParams();
    const { currentUser } = useAuth();
    const [video, setVideo] = useState<Video | null>(null);
    const [loading, setLoading] = useState(true);
    const [isInWatchList, setIsInWatchList] = useState(false);
    const [watchlistLoading, setWatchlistLoading] = useState(false);

    // Fetch video data from backend
    useEffect(() => {
        const fetchVideo = async () => {
            if (!id) return;
            setLoading(true);
            try {
                const data = await getVideoById(Number(id));
                setVideo(data);
            } catch (error) {
                console.error('Error fetching video:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchVideo();
    }, [id]);

    // Check if video is in user's watchlist
    useEffect(() => {
        const checkWatchlist = async () => {
            if (!currentUser || !id) return;
            try {
                const watchlist = await getUserWatchlist(currentUser.id);
                setIsInWatchList(watchlist.some(item => item.videoId === Number(id)));
            } catch (error) {
                console.error('Error checking watchlist:', error);
            }
        };
        checkWatchlist();
    }, [currentUser, id]);

    // Record watch history when video is viewed
    useEffect(() => {
        const recordView = async () => {
            if (!currentUser || !id) return;
            try {
                await recordWatch({
                    userId: currentUser.id,
                    videoId: Number(id),
                    progressTime: 0,
                    completed: false,
                });
            } catch (error) {
                console.error('Error recording watch:', error);
            }
        };
        recordView();
    }, [currentUser, id]);

    if (loading) return (
        <div className="flex justify-center items-center min-h-[60vh]">
            <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
    );

    if (!video) return (
        <div className="alert alert-error max-w-lg mx-auto mt-10">
            <span>Vidéo non trouvée.</span>
        </div>
    );

    const toggleWatchList = async () => {
        if (!currentUser) {
            swal("Attention", "Connectez-vous pour gérer votre liste", "warning");
            return;
        }

        setWatchlistLoading(true);
        try {
            if (isInWatchList) {
                await removeFromWatchlist(currentUser.id, video.id);
                setIsInWatchList(false);
                swal("Succès", "Retiré de votre liste", "success");
            } else {
                await addToWatchlist(currentUser.id, video.id);
                setIsInWatchList(true);
                swal("Succès", "Ajouté à votre liste", "success");
            }
        } catch (error) {
            swal("Erreur", "Une erreur s'est produite", "error");
        } finally {
            setWatchlistLoading(false);
        }
    };

    const categoryLabel: Record<string, string> = {
        ACTION: 'Action',
        COMEDIE: 'Comédie',
        DRAME: 'Drame',
        SCIENCE_FICTION: 'Science-Fiction',
        THRILLER: 'Thriller',
        HORREUR: 'Horreur',
    };

    return (
        <div className="container mx-auto p-4 md:p-8 max-w-5xl">
            <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-2xl bg-black">
                {video.trailerUrl ? (
                    <iframe
                        className="w-full h-full"
                        src={`${video.trailerUrl}?autoplay=1`}
                        title={video.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-white">
                        <span className="text-xl">Aucun trailer disponible</span>
                    </div>
                )}
            </div>

            <div className="mt-8 space-y-4">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <h1 className="text-3xl font-bold">{video.title}</h1>
                    <button
                        onClick={toggleWatchList}
                        disabled={watchlistLoading}
                        className={`btn ${isInWatchList ? 'btn-outline btn-error' : 'btn-primary'}`}
                    >
                        {watchlistLoading ? (
                            <span className="loading loading-spinner loading-sm"></span>
                        ) : (
                            isInWatchList ? 'Retirer de ma liste' : 'Ajouter à ma liste'
                        )}
                    </button>
                </div>

                <div className="flex gap-2">
                    <div className="badge badge-secondary">{video.releaseYear}</div>
                    <div className="badge badge-outline">{video.duration} min</div>
                    <div className="badge badge-ghost">{categoryLabel[video.category] || video.category}</div>
                    <div className="badge badge-accent">{video.type}</div>
                    {video.rating && <div className="badge badge-warning">★ {video.rating}</div>}
                </div>

                <div className="divider">Description</div>

                <p className="text-lg leading-relaxed opacity-80 whitespace-pre-wrap">
                    {video.description}
                </p>

                <div className="bg-base-200 p-6 rounded-xl space-y-2 mt-6">
                    <p><strong>Réalisateur:</strong> <span className="text-primary">{video.director}</span></p>
                    <p><strong>Casting:</strong> {video.cast}</p>
                </div>
            </div>
        </div>
    );
}