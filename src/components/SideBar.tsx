import { useEffect, useState } from "react"
import { getAllShows } from "../services/shows";

interface Show {
    _id: string,
    movieTitle: string,
    showTime: string,
    totalSeats: number,
    availableSeats: number,
    heldSeats: number,
    bookedSeats: number,
    theaterName: string,
    screenNumber: string,
    movieDuration: number,
    createdAt: string,
    updatedAt: string,
    formattedShowTime: string,
    isActive: boolean;
}

export default function SideBar({setShowId}: {setShowId: (value: string) => void}) {
    const [shows, setShows] = useState<Show[]>([])
    const [loading, setLoading] = useState(true);
    const [selectedShow, setSelectedShow] = useState<string | null>(null);

    useEffect(() => {
        const fetchShows = async () => {
            try {
                const showsData = await getAllShows()
                console.log(showsData.data);                
                setShows(showsData.data.shows)
                setLoading(false)
            } catch (error) {
                console.error("Error fetching shows:", error);
            }
        }

        fetchShows()
    }, [])

    const handleShowSelect = (showId: string) => {
        setSelectedShow(showId);
        setShowId(showId);
    };

    if (loading) {
        return (
            <div className="flex flex-col gap-10 p-4 bg-linear-to-b from-red-400 via-red-600 to-black h-screen">
                <h2 className="text-3xl font-bold text-gray-300">Book Now</h2>
                <div className="flex justify-center items-center h-40">
                    <p className="text-gray-300">Loading shows...</p>
                </div>
            </div>
        );
    }

    if (shows?.length === 0) {
        return (
            <div className="flex flex-col gap-10 p-4 bg-linear-to-b from-red-400 via-red-600 to-black h-screen">
                <h2 className="text-3xl font-bold text-gray-300">Book Now</h2>
                <div className="flex justify-center items-center h-40">
                    <p className="text-gray-300">No shows available</p>
                </div>
            </div>
        );
    }
    return (
        <div className="flex flex-col gap-10 p-4 bg-linear-to-b from-red-400 via-red-600 to-black h-screen">
            <h2 className="text-3xl font-bold text-gray-300">Book Now</h2>
            <div className="flex flex-col gap-5">
                {shows?.map((show) => (
                    <div key={show?._id} className={`border p-3 rounded-lg cursor-pointer transition-all duration-200 ${selectedShow === show._id ? "border-l-4 border-black shadow-lg" : "border-gray-300 hover:border-l-4 hover:border-amber-800 shadow-md"}`} onClick={() => handleShowSelect(show?._id)}>
                        <h3 className="font-semibold text-2xl">{show?.movieTitle ?? "-"}</h3>
                        <div className="flex items-center justify-start gap-5 text-base">
                            <p>{show?.theaterName ?? "-"}</p>
                            <p>{show?.movieDuration ?? "-"} Minutes</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}