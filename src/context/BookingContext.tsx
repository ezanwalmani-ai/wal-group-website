import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

interface BookingContextType {
  isBookDemoOpen: boolean;
  openBookDemo: () => void;
  closeBookDemo: () => void;
}

const BookingContext = createContext<BookingContextType>({
  isBookDemoOpen: false,
  openBookDemo: () => {},
  closeBookDemo: () => {},
});

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isBookDemoOpen, setIsBookDemoOpen] = useState(false);

  const openBookDemo = useCallback(() => setIsBookDemoOpen(true), []);
  const closeBookDemo = useCallback(() => setIsBookDemoOpen(false), []);

  const value = useMemo(() => ({
    isBookDemoOpen,
    openBookDemo,
    closeBookDemo,
  }), [isBookDemoOpen, openBookDemo, closeBookDemo]);

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => useContext(BookingContext);
