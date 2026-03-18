import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createVideo } from '../services/videoService';
import type { Video } from '../model/Video.model';

const types: { value: Video['type']; label: string }[] = [
    { value: 'FILM', label: 'Film' },
    { value: 'SERIE', label: 'Série' },
];

const categories: { value: Video['category']; label: string }[] = [
    { value: 'ACTION', label: 'Action' },
    { value: 'COMEDIE', label: 'Comédie' },
    { value: 'DRAME', label: 'Drame' },
    { value: 'SCIENCE_FICTION', label: 'Science-Fiction' },
    { value: 'THRILLER', label: 'Thriller' },
    { value: 'HORREUR', label: 'Horreur' },
];

export default function CreateVideo() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [form, setForm] = useState<Omit<Video, 'id'>>({
        title: '',
        description: '',
        thumbnailUrl: '',
        trailerUrl: '',
        duration: 0,
        releaseYear: new Date().getFullYear(),
        type: 'FILM',
        category: 'ACTION',
        rating: 0,
        director: '',
        cast: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: ['duration', 'releaseYear', 'rating'].includes(name) ? Number(value) : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const created = await createVideo(form);
            navigate(`/video/${created.id}`);
        } catch (err: any) {
            console.error(err);
            setError(err?.response?.data?.message || 'Erreur lors de la création de la vidéo');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6 bg-base-200 min-h-screen flex justify-center">
            <div className="w-full max-w-3xl">
                <h1 className="text-3xl font-bold mb-6">Ajouter une vidéo</h1>

                {error && (
                    <div className="alert alert-error shadow-lg mb-6">
                        <span>{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="bg-base-100 p-6 rounded-2xl shadow-lg border border-base-300 space-y-4">
                    {/* Title */}
                    <div className="form-control">
                        <label className="label"><span className="label-text">Titre *</span></label>
                        <input
                            type="text"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            className="input input-bordered"
                            required
                        />
                    </div>

                    {/* Description */}
                    <div className="form-control">
                        <label className="label"><span className="label-text">Description</span></label>
                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            className="textarea textarea-bordered h-24"
                        />
                    </div>

                    {/* Thumbnail & Trailer URLs */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="form-control">
                            <label className="label"><span className="label-text">URL de la miniature</span></label>
                            <input
                                type="url"
                                name="thumbnailUrl"
                                value={form.thumbnailUrl}
                                onChange={handleChange}
                                className="input input-bordered"
                            />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">URL de la bande-annonce</span></label>
                            <input
                                type="url"
                                name="trailerUrl"
                                value={form.trailerUrl}
                                onChange={handleChange}
                                className="input input-bordered"
                            />
                        </div>
                    </div>

                    {/* Duration, Release Year, Rating */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="form-control">
                            <label className="label"><span className="label-text">Durée (min)</span></label>
                            <input
                                type="number"
                                name="duration"
                                value={form.duration}
                                onChange={handleChange}
                                className="input input-bordered"
                                min={0}
                            />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Année de sortie</span></label>
                            <input
                                type="number"
                                name="releaseYear"
                                value={form.releaseYear}
                                onChange={handleChange}
                                className="input input-bordered"
                                min={1900}
                                max={2100}
                            />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Note (0-10)</span></label>
                            <input
                                type="number"
                                name="rating"
                                value={form.rating}
                                onChange={handleChange}
                                className="input input-bordered"
                                min={0}
                                max={10}
                                step={0.1}
                            />
                        </div>
                    </div>

                    {/* Type & Category */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="form-control">
                            <label className="label"><span className="label-text">Type *</span></label>
                            <select
                                name="type"
                                value={form.type}
                                onChange={handleChange}
                                className="select select-bordered"
                            >
                                {types.map(t => (
                                    <option key={t.value} value={t.value}>{t.label}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Catégorie *</span></label>
                            <select
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                                className="select select-bordered"
                            >
                                {categories.map(c => (
                                    <option key={c.value} value={c.value}>{c.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Director & Cast */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="form-control">
                            <label className="label"><span className="label-text">Réalisateur</span></label>
                            <input
                                type="text"
                                name="director"
                                value={form.director}
                                onChange={handleChange}
                                className="input input-bordered"
                            />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Casting</span></label>
                            <input
                                type="text"
                                name="cast"
                                value={form.cast}
                                onChange={handleChange}
                                className="input input-bordered"
                                placeholder="Acteur 1, Acteur 2, ..."
                            />
                        </div>
                    </div>

                    {/* Submit */}
                    <div className="flex justify-end gap-3 pt-4">
                        <button type="button" className="btn btn-ghost" onClick={() => navigate('/')}>
                            Annuler
                        </button>
                        <button type="submit" className={`btn btn-primary ${loading ? 'loading' : ''}`} disabled={loading}>
                            {loading ? 'Création...' : 'Créer la vidéo'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
