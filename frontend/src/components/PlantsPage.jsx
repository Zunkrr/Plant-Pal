import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import HeaderBar from "./HeaderBarComponent";
import SearchBarComponent from "./SearchBarComponent";
import Layout from "./Layout";
import styles from "../css/PlantsPage.module.css";

function PlantsPage() {
  const [plants, setPlants] = useState([]); // plants currently displayed on screen, changes based on search
  const [allPlants, setAllPlants] = useState([]); // full list of plants, always has complete contents

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  //api url for vite app
  const apiUrl = "https://plantpal-api-egb3e7htchhpcda9.eastus-01.azurewebsites.net";

  // TODO PLANT PAGE PAGINATION
//     // Next page button
//     <button onClick={() => {
//         setCurrentPage(currentPage + 1);
//         loadPlants(currentPage + 1);
//     }}>
//         Next Page
//     </button>
//
// // Previous page button
//     <button onClick={() => {
//         setCurrentPage(currentPage - 1);
//         loadPlants(currentPage - 1);
//     }}>

  /**
   * Finds plant names that match user's search input and displays them on page
   * @param searchQuery - user input string to search for
   */
  const handleSearch = async (searchQuery) => {
    console.log(`[P] Search initiated with query: [${searchQuery}]`); // debug

    // do nothing if the query is just whitespace
    if (!searchQuery.trim()) {
      console.log("Empty search."); // debug
      return;
    }

    // make new list of plants (from full list) that match the given searchQuery string
    const filtered = allPlants.filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    console.log(`[P] Search yielded:`, filtered); // debug

    // update plant grid to show matches
    setPlants(filtered);
  }

  useEffect(() => {
    async function fetchPlants() {
        let page = 1;
      try {
        const response = await fetch(
          `${apiUrl}/api/plant-collection?page=${page}`, {
                method: "GET",
                credentials: "omit",
            });
        if (!response.ok) throw new Error("Failed to fetch plant data");
        const data = await response.json();

        const paginationInfo = data.page;
        console.log("Page:", paginationInfo); // debug

        console.log("[Page] Loaded plants:", data.plants); // debug

        setPlants(data.plants); // plants displayed on page, changes with search

      } catch (err) {
        console.error("Error fetching plants:", err);
        setError(err.message);
      }
    }

    async function fetchAllPlants() {
      let page = "all";
    try {
      const response = await fetch(
        `${apiUrl}/api/plant-collection?page=${page}`, {
              method: "GET",
              credentials: "omit",
          });
      if (!response.ok) throw new Error("Failed to fetch plant data");
      const data = await response.json();

      console.log("Page:", page); // debug
      console.log("[All] Loaded plants:", data.plants); // debug

      setAllPlants(data.plants); // full list of plants

    } catch (err) {
      console.error("Error fetching plants:", err);
      setError(err.message);
    }
  }

  async function loadPlants() {
    await fetchPlants();
    await fetchAllPlants();
    setLoading(false);
  }

  loadPlants();
  }, [apiUrl]);

  if (loading) return <p>Loading plants...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <>
      <HeaderBar />
      <Layout>
        <div className={styles.body}>
          <h1>Search Plants</h1>

          <div className={styles.search}>
            <div style={{ maxWidth: "400px" }}>
              {/* Import Search Bar component */}
              <SearchBarComponent onSearch={handleSearch} />
            </div>
          </div>
          <div className={styles.plantGrid}>
            {plants.map((plant) => (
              <Link to={`/plantcard/${plant.id}`} className={styles.link} key={plant.id}>
                <div className={styles.plantCard}>
                  <img
                    src={
                      plant.image !== "Unknown" ? plant.image : "/placeholder.png"
                    }
                    alt="No Image Provided"
                    className={styles.plantImg}
                  />
                  <p>Name: {plant.name}</p>
                  <p>Family: {plant.family}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Layout>
    </>
  );
}

export default PlantsPage;
