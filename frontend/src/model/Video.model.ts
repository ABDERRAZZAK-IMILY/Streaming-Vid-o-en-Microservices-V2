export interface Video {
    id: number;
    title: string;
    description: string;
    thumbnailUrl: string;
    trailerUrl: string;
    duration: number;
    releaseYear: number;
    type: 'FILM' | 'SERIE';
    category: 'ACTION' | 'COMEDIE' | 'DRAME' | 'SCIENCE_FICTION' | 'THRILLER' | 'HORREUR';
    rating: number;
    director: string;
    cast: string;
}