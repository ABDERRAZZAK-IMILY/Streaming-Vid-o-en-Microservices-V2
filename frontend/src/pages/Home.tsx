import { useState, useEffect } from 'react';
import { getAllVideos, searchVideos, getVideosByType, getVideosByCategory } from '../services/videoService';
import { VideoCard } from '../components/VideoCard';
import type { Video } from '../model/Video.model';

export default function Home() {
    const [videos, setVideos] = useState<Video[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedType, setSelectedType] = useState('ALL');
    const [selectedCategory, setSelectedCategory] = useState('ALL');

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                let data: Video[];

                if (searchTerm.trim()) {
                    data = await searchVideos(searchTerm);
                } else if (selectedType !== 'ALL' && selectedCategory !== 'ALL') {
                    data = await getVideosByType(selectedType);
                    data = data.filter(v => v.category === selectedCategory);
                } else if (selectedType !== 'ALL') {
                    data = await getVideosByType(selectedType);
                } else if (selectedCategory !== 'ALL') {
                    data = await getVideosByCategory(selectedCategory);
                } else {
                    data = await getAllVideos();
                }

                setVideos(data);
            } catch (error) {
                console.error("Erreur lors de la récupération des vidéos:", error);
                setVideos([]);
            } finally {
                setLoading(false);
            }
        };

        const timeoutId = setTimeout(fetchData, 400);
        return () => clearTimeout(timeoutId);
    }, [searchTerm, selectedType, selectedCategory]);

    const types = [
        { value: 'ALL', label: 'Tous les formats' },
        { value: 'FILM', label: 'Films' },
        { value: 'SERIE', label: 'Séries' },
    ];

    const categories = [
        { value: 'ALL', label: 'Toutes les catégories' },
        { value: 'ACTION', label: 'Action' },
        { value: 'COMEDIE', label: 'Comédie' },
        { value: 'DRAME', label: 'Drame' },
        { value: 'SCIENCE_FICTION', label: 'Science-Fiction' },
        { value: 'THRILLER', label: 'Thriller' },
        { value: 'HORREUR', label: 'Horreur' },
    ];

    return (
        <div className="p-6 bg-base-200 min-h-screen">
            <header className="flex flex-col md:flex-row gap-4 mb-8 items-center bg-base-100 p-6 rounded-2xl shadow-lg border border-base-300">
                <div className="relative w-full max-w-md">
                    <input
                        type="text"
                        placeholder="Rechercher des films, séries..."
                        className="input input-bordered w-full pr-10 focus:input-primary"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    {loading && <span className="loading loading-spinner loading-sm absolute right-3 top-4 text-primary"></span>}
                </div>

                <div className="flex flex-wrap gap-2">
                    <select
                        className="select select-bordered select-primary"
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                    >
                        {types.map(t => (
                            <option key={t.value} value={t.value}>{t.label}</option>
                        ))}
                    </select>

                    <select
                        className="select select-bordered select-secondary"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        {categories.map(cat => (
                            <option key={cat.value} value={cat.value}>{cat.label}</option>
                        ))}
                    </select>
                </div>
                <div className="ml-auto hidden lg:block text-sm opacity-50">
                    {videos.length} résultats trouvés
                </div>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {videos.map(video => (
                    <VideoCard key={video.id} video={video} />
                ))}
            </div>

            {!loading && videos.length === 0 && (
                <div className="alert alert-warning shadow-lg mt-10">
                    <span>Aucun contenu trouvé</span>
                </div>
            )}
        </div>
    );
}