
import {
    createContext,
    useContext,
    useState
} from "react";

const FilterContext = createContext();

export function FilterProvider({ children }) {

    const [filter, setFilter] = useState("All");

    return (
        <FilterContext.Provider value={{ filter, setFilter }}>
            {children}
        </FilterContext.Provider>
    );
}

export function useFilter() {
    return useContext(FilterContext);
}
