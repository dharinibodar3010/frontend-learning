
import { useFilter } from "../context/FilterContext";

function FilterBar() {

    const { filter, setFilter } = useFilter();

    return (
        <div className="filter-section">

            <h2>Filter Guests</h2>

            <button
                className={filter === "All" ? "active" : ""}
                onClick={() => setFilter("All")}
            >
                All
            </button>

            <button
                className={filter === "Confirmed" ? "active" : ""}
                onClick={() => setFilter("Confirmed")}
            >
                Confirmed
            </button>

            <button
                className={filter === "Declined" ? "active" : ""}
                onClick={() => setFilter("Declined")}
            >
                Declined
            </button>

            <button
                className={filter === "Pending" ? "active" : ""}
                onClick={() => setFilter("Pending")}
            >
                Pending
            </button>

        </div>
    );
}

export default FilterBar;
