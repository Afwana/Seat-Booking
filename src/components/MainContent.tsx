import { useMemo, useState } from "react";

type Seat = {
  id: string;
  number: number;
  isUnavailable: boolean;
};

const TOTAL_SEATS = 55;
const SEATS_PER_ROW = 10;

export default function MainContent({showId}: {showId: string}) {
    console.log(showId);
    
    const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

    const seatLayout = useMemo(() => {
        const rowsCount = Math.ceil(TOTAL_SEATS / SEATS_PER_ROW);
        const layout: { rowLabel: string; seats: Seat[] }[] = [];

        let seatCounter = 1;

        for (let i = 0; i < rowsCount; i++) {
        const rowLabel = String.fromCharCode(65 + i); // A, B, C...
        const rowSeats: Seat[] = [];

        for (let j = 1; j <= SEATS_PER_ROW && seatCounter <= TOTAL_SEATS; j++) {
            rowSeats.push({
            id: `${rowLabel}${j}`,
            number: j,
            // eslint-disable-next-line react-hooks/purity
            isUnavailable: Math.random() < 0.1,
            });
            seatCounter++;
        }

        layout.push({ rowLabel, seats: rowSeats });
        }

        return layout;
    }, []);

    const handleSeatClick = (seatId: string, isUnavailable: boolean) => {
        if (isUnavailable) return;

        setSelectedSeats((prev) =>
        prev.includes(seatId)
            ? prev.filter((id) => id !== seatId)
            : [...prev, seatId]
        );
    };
    
return (
    <div className="flex flex-col p-8 h-screen">
        <div className="p-3 bg-gray-300 rounded-lg shadow-md text-red-500 flex items-center justify-between gap-3">
            <div className="flex flex-col gap-1">
                <p className="font-bold text-3xl">SpiderMan - No Way Home</p>
                <p className="font-medium text-lg flex items-center justify-start gap-5">
                    <span>Main Theater</span>
                    <span>Screen 1</span>
                </p>
            </div>
            <div className="flex flex-col gap-1">
                <p className="font-medium text-xl">Mon, Jan 26, 2026, 12:30 AM</p>
                <p className="font-medium text-lg">
                    2 hour 30 minutes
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
                                    key={seat.id}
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
                                    key={seat.id}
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
    </div>
)}

function SeatButton({
  seat,
  selectedSeats,
  onClick,
}: {
  seat: Seat;
  selectedSeats: string[];
  onClick: (id: string, unavailable: boolean) => void;
}) {
  const isSelected = selectedSeats.includes(seat.id);

  return (
    <button
      disabled={seat.isUnavailable}
      onClick={() => onClick(seat.id, seat.isUnavailable)}
      className={`w-10 h-10 rounded-md border font-medium transition
        ${
          seat.isUnavailable
            ? "bg-gray-400 cursor-not-allowed"
            : isSelected
            ? "bg-green-500 text-white border-green-600 scale-105"
            : "bg-red-200 hover:bg-red-300 hover:scale-110"
        }`}
    >
      {seat.number}
    </button>
  );
}