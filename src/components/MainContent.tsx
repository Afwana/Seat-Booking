import { useEffect, useMemo, useState } from "react";
import { getSeatsOfShow, getShowById } from "../services/shows";
import type {
  Seat,
  SeatHeldRequest,
  ShowResponse,
} from "../Utils/general.types";
import { bookingConfirm, heldBooking } from "../services/booking";

export default function MainContent({
  showId,
}: {
  showId: string | undefined;
}) {
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [showDetails, setShowDetails] = useState<ShowResponse | null>(null);
  const [seats, setSeats] = useState<Seat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [isHolding, setIsHolding] = useState(false);
  const [isBooking, setIsBooking] = useState(false);
  const [holdError, setHoldError] = useState<string | null>(null);

  useEffect(() => {
    const fetchShowData = async () => {
      if (!showId) {
        setShowDetails(null);
        setSeats([]);
        setLoading(false);
        setBookingId(null);
        setSelectedSeats([]);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        setHoldError(null);

        const showData = await getShowById(showId);
        setShowDetails(showData);

        const seatsData = await getSeatsOfShow(showId);
        if (seatsData.success && seatsData.data) {
          setSeats(seatsData?.data?.seats);
        } else {
          setSeats([]);
        }
      } catch (error) {
        console.error("Error fetching show data:", error);
        setError("Failed to load show data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchShowData();
  }, [showId]);
  console.log(showDetails);
  console.log(seats);

  const seatLayout = useMemo(() => {
    if (seats.length === 0) {
      console.log("No seats data available");
      return [];
    }

    const seatsByRow: { [key: string]: Seat[] } = {};

    seats.forEach((seat) => {
      const rowLetter = seat.seatNumber.charAt(0).toUpperCase();

      if (!seatsByRow[rowLetter]) {
        seatsByRow[rowLetter] = [];
      }

      seatsByRow[rowLetter].push(seat);
    });

    const sortedRows = Object.keys(seatsByRow).sort();

    const layout = sortedRows.map((rowLabel) => {
      const rowSeats = seatsByRow[rowLabel].sort((a, b) => {
        const numA = parseInt(a.seatNumber.substring(1));
        const numB = parseInt(b.seatNumber.substring(1));
        return numA - numB;
      });

      return { rowLabel, seats: rowSeats };
    });

    return layout;
  }, [seats]);

  const handleSeatClick = (
    seatId: string,
    seatNumber: string,
    isUnavailable: boolean,
  ) => {
    if (isUnavailable) return;

    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((id) => id !== seatId)
        : [...prev, seatNumber],
    );
  };

  const handleHeldSeats = async () => {
    if (!showId || selectedSeats.length === 0) return;

    try {
      setIsHolding(true);
      setHoldError(null);

      const seatData: SeatHeldRequest = {
        seatNumbers: selectedSeats,
      };

      const response = await heldBooking(showId, seatData);
      const bookingIdFromResponse = response?.bookingId;
      setBookingId(bookingIdFromResponse);
    } catch (error) {
      console.error("Error holding seats:", error);
      setHoldError("Failed to hold seats. Please try again.");
    } finally {
      setIsHolding(false);
    }
  };

  const handleConfirmBooking = async () => {
    if (!bookingId) return;

    try {
      setIsBooking(true);
      const response = await bookingConfirm(bookingId);

      if (response.success) {
        setSelectedSeats([]);
        setBookingId(null);
        alert("Booking confirmed successfully!");
      } else {
        alert(response.message || "Failed to confirm booking");
      }
    } catch (error) {
      console.error("Error confirming booking:", error);
      alert("Failed to confirm booking. Please try again.");
    } finally {
      setIsBooking(false);
    }
  };

  const handleCancel = () => {
    setSelectedSeats([]);
    setBookingId(null);
    setHoldError(null);
  };

  console.log(holdError);

  if (!showId) {
    return (
      <div className="flex flex-col p-8 h-screen justify-center items-center bg-gray-900">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-300 mb-4">
            Select a Show
          </h3>
          <p className="text-gray-400">
            Choose a show from the sidebar to view details and book seats.
          </p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex flex-col p-8 h-screen justify-center items-center bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mb-4"></div>
        <p className="text-gray-300">Loading show details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col p-8 h-screen justify-center items-center bg-gray-900">
        <div className="text-center text-red-400">
          <h3 className="text-2xl font-bold mb-4">Error</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!showDetails) {
    return (
      <div className="flex flex-col p-8 h-screen justify-center items-center bg-gray-900">
        <div className="text-center text-gray-400">
          <h3 className="text-2xl font-bold mb-4">No Show Data</h3>
          <p>Could not load show details.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col p-8 h-screen">
      <div className="p-3 bg-gray-300 rounded-lg shadow-md text-red-500 flex items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <p className="font-bold text-3xl">
            {showDetails?.data?.show?.data?.movieTitle ?? "-"}
          </p>
          <p className="font-medium text-lg flex items-center justify-start gap-5">
            <span>{showDetails?.data?.show?.data?.theaterName ?? "-"}</span>
            <span>{showDetails?.data?.show?.data?.screenNumber ?? "-"}</span>
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <p className="font-medium text-xl">
            {showDetails?.data?.show?.formattedShowTime ?? "-"}
          </p>
          <p className="font-medium text-lg">
            {showDetails?.data?.show?.data?.movieDuration ?? "-"} Minutes
          </p>
        </div>
      </div>
      <div className="flex justify-center mt-10">
        <div className="flex flex-col gap-4">
          {[...seatLayout].reverse().map((row) => (
            <div key={row.rowLabel} className="flex items-center gap-4">
              {/* Left Label */}
              <div className="w-6 text-center font-bold text-red-800">
                {row.rowLabel}
              </div>

              {/* Left Seats */}
              <div className="flex gap-2">
                {row.seats.slice(0, 5).map((seat) => (
                  <SeatButton
                    key={seat._id}
                    seat={seat}
                    selectedSeats={selectedSeats}
                    onClick={handleSeatClick}
                  />
                ))}
              </div>

              {/* Center Gap */}
              <div className="w-10" />

              {/* Right Seats */}
              <div className="flex gap-2">
                {row.seats.slice(5).map((seat) => (
                  <SeatButton
                    key={seat._id}
                    seat={seat}
                    selectedSeats={selectedSeats}
                    onClick={handleSeatClick}
                  />
                ))}
              </div>

              {/* Right Label */}
              <div className="w-6 text-center font-bold text-red-700">
                {row.rowLabel}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center gap-5 text-black mt-12">
        <div className="flex items-center gap-3">
          <p>Available Seats:</p>
          <div className="w-5 h-5 bg-red-200"></div>
        </div>
        <div className="flex items-center gap-3">
          <p>Selected Seats:</p>
          <div className="w-5 h-5 bg-green-500"></div>
        </div>
        <div className="flex items-center gap-3">
          <p>Booked Seats:</p>
          <div className="w-5 h-5 bg-gray-400"></div>
        </div>
      </div>

      {selectedSeats.length > 0 && (
        <div className="p-6 border rounded-lg border-gray-300 w-[580px] mx-auto mt-10">
          <p className="text-black font-semibold text-lg">
            Are you sure?! You want to proceed with selected seats?
          </p>
          <div className="flex items-center justify-center gap-5 mt-8">
            <button
              className="border text-gray-400 border-gray-400 p-3 rounded-lg w-28 shadow-md font-bold cursor-pointer"
              onClick={handleCancel}
              disabled={isHolding || isBooking}
            >
              Cancel
            </button>
            <button
              className="border text-white border-gray-400 bg-green-500 p-3 rounded-lg w-32 shadow-md font-bold cursor-pointer"
              onClick={handleHeldSeats}
            >
              Held
            </button>
            <button
              className="border text-gray-400 border-gray-400 bg-red-500 p-3 rounded-lg w-32 shadow-md font-bold cursor-pointer"
              onClick={handleConfirmBooking}
            >
              Book
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function SeatButton({
  seat,
  selectedSeats,
  onClick,
}: {
  seat: Seat;
  selectedSeats: string[];
  onClick: (id: string, seatNumber: string, unavailable: boolean) => void;
}) {
  const isUnavailable = seat.status === "BOOKED" || seat.status === "HELD";
  const isSelected = selectedSeats.includes(seat.seatNumber);

  return (
    <button
      disabled={isUnavailable}
      onClick={() => onClick(seat._id, seat.seatNumber, isUnavailable)}
      className={`w-10 h-10 rounded-md border font-medium transition
        ${
          seat.status === "BOOKED"
            ? "bg-gray-400 cursor-not-allowed"
            : seat.status === "HELD"
              ? "bg-blue-500 text-white border-blue-600 scale-105"
              : isSelected
                ? "bg-green-500 text-white border-green-600 scale-105"
                : "bg-red-200 hover:bg-red-300 hover:scale-110"
        }`}
    >
      {seat.seatNumber}
    </button>
  );
}
