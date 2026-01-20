export interface SeatHeldRequest {
  seatNumbers: string[];
}

export interface Show {
  _id: string;
  movieTitle: string;
  showTime: string;
  totalSeats: number;
  availableSeats: number;
  heldSeats: number;
  bookedSeats: number;
  theaterName: string;
  screenNumber: string;
  movieDuration: number;
  createdAt: string;
  updatedAt: string;
  formattedShowTime: string;
  isActive: boolean;
}

export type Seat = {
  _id: string;
  showId: string;
  seatNumber: string;
  status: string;
  holdUntil: string | null;
  bookingId: string;
  createdAt: string;
  updatedAt: string;
  isExpired: boolean;
  expiresIn: number | null;
};

export type ShowDetails = {
  data: {
    _id: string;
    movieTitle: string;
    showTime: string;
    totalSeats: number;
    availableSeats: number;
    heldSeats: number;
    bookedSeats: number;
    theaterName: string;
    screenNumber: string;
    movieDuration: number;
    createdAt: string;
    updatedAt: string;
  };
  formattedShowTime: string;
  isActive: boolean;
};

export type ShowResponse = {
  success: boolean;
  data: {
    show: ShowDetails;
    seatSummary: {
      total: number;
      available: number;
      held: number;
      booked: number;
    };
  };
};
