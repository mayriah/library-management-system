import { createContext, useContext, useEffect, useReducer } from "react";

const ReadingListContext = createContext(null);
const STORAGE_KEY = "readingList";

function readInitialList() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readingListReducer(state, action) {
  switch (action.type) {
    case "ADD_BOOK":
      return state.some((book) => book.id === action.payload.id)
        ? state
        : [...state, action.payload];
    case "REMOVE_BOOK":
      return state.filter((book) => book.id !== action.payload);
    case "CLEAR_LIST":
      return [];
    default:
      return state;
  }
}

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    undefined,
    readInitialList,
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(readingList));
    } catch (error) {
      console.error("Could not save the reading list.", error);
    }
  }, [readingList]);

  const addBook = (book) => dispatch({ type: "ADD_BOOK", payload: book });
  const removeBook = (bookId) => dispatch({ type: "REMOVE_BOOK", payload: bookId });
  const clearList = () => dispatch({ type: "CLEAR_LIST" });

  return (
    <ReadingListContext.Provider value={{ readingList, dispatch, addBook, removeBook, clearList }}>
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  const context = useContext(ReadingListContext);
  if (!context) throw new Error("useReadingList must be used within ReadingListProvider");
  return context;
}
