import React, { useState } from "react";
import styles from "../css/SearchBar.module.css";

/**
 * Component allowing users to filter/search for plants by common name
 * 
 * @param onSearch - parent component's search handler
 */
function SearchBarComponent(onSearch) {

    // state to store user input from text box
    const [searchQuery, setSearchQuery] = useState("");

    /**
     * Activates search by calling 'handleSearch' if enter is pressed
     * @param e - user keypress input
     */
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    /**
     * Executes search through parent 'onSearch' function
     */
    const handleSearch = () => {
        console.log(`[SBC] Search initiated with query: [${searchQuery}]`); // debug

        // call parent component's onSearch function
        if (onSearch) onSearch(searchQuery);
    }

    return (
        <div className={styles.searchBarContainer}>
            <div className={styles.searchBarWrapper}>
                <div className={styles.searchInputContainer}>

                    {/* Search Bar text input */}
                    <input
                        type="text"
                        className={styles.searchInput}
                        placeholder="Search for a plant..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)} // updates searchQuery value on every change
                        onKeyDown={handleKeyPress} // checks for enter being pressed (activates search)
                    />

                    {/* Search (Magnifying Glass) Button */}
                    <button 
                        className={styles.searchButton}
                        onClick={handleSearch} // activates search if pressed
                    >
                        🔍
                    </button>

                </div>
            </div>
        </div>
    )
}

export default SearchBarComponent;