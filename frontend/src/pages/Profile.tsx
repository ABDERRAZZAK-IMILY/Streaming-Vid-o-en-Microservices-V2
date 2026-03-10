import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { getUserStats } from '../services/statsService';
import type { WatchStats } from '../model/WatchStats.model';

export default function Profile() {
    const { currentUser } = useAuth();
    const [stats, setStats] = useState<WatchStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            if (!currentUser) {
                setLoading(false);
                return;
            }
            try {
                const data = await getUserStats(currentUser.id);
                setStats(data);
            } catch (error) {
                console.error('Error fetching stats:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, [currentUser]);

    if (!currentUser) return <div className="p-10 text-center">Please log in</div>;

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Profile</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Account Information */}
                <div className="card bg-base-100 shadow-xl p-6">
                    <h2 className="card-title border-b pb-2 mb-4">Account Information</h2>
                    <p><strong>Username:</strong> {currentUser.username}</p>
                    <p><strong>Email:</strong> {currentUser.email}</p>
                </div>

                {/* Statistics */}
                <div className="card bg-base-100 shadow-xl p-6">
                    <h2 className="card-title border-b pb-2 mb-4">Watch Statistics</h2>
                    {loading ? (
                        <div className="flex justify-center py-4">
                            <span className="loading loading-spinner loading-md text-primary"></span>
                        </div>
                    ) : stats ? (
                        <div className="stats stats-vertical shadow">
                            <div className="stat">
                                <div className="stat-title">Videos in My List</div>
                                <div className="stat-value text-primary">{stats.watchlistSize}</div>
                            </div>
                            <div className="stat">
                                <div className="stat-title">Total Views</div>
                                <div className="stat-value text-secondary">{stats.totalWatched}</div>
                            </div>
                            <div className="stat">
                                <div className="stat-title">Completed</div>
                                <div className="stat-value text-accent">{stats.completedCount}</div>
                            </div>
                            <div className="stat">
                                <div className="stat-title">In Progress</div>
                                <div className="stat-value text-warning">{stats.inProgressCount}</div>
                            </div>
                        </div>
                    ) : (
                        <div className="stats stats-vertical shadow">
                            <div className="stat">
                                <div className="stat-title">Videos in My List</div>
                                <div className="stat-value text-primary">0</div>
                            </div>
                            <div className="stat">
                                <div className="stat-title">Total Views</div>
                                <div className="stat-value text-secondary">0</div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}