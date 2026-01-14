import React, { use, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "leaflet/dist/leaflet.css";
import styles from "../css/PlantCard.module.css";
import { useNavigate } from "react-router-dom";
import HeaderBar from "./HeaderBarComponent";
import Layout from "./Layout";

function PlantCard() {
  const navigate = useNavigate();
  const [selectedPlant, setSelectedPlant] = useState("");
  const [isStarred, setIsStarred] = useState(false);
  const [plantData, setPlantData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // grabs plant ID from URL params
  const { id } = useParams(); 
  const plantId = Number(id) || 1; 

  //api constant for vite app
  const apiUrl = "https://plantpal-api-egb3e7htchhpcda9.eastus-01.azurewebsites.net";

  //fetches whether the plant is favorited on component load
  useEffect(() => {
    const fetchFavoriteStatus = async () => {
      try {
        const response = await fetch(`${apiUrl}/user/get-favorite-plant-id`, {
          credentials: "include",
        });
        if (!response.ok) throw new Error("Failed to fetch favorite status");
        const data = await response.json();

        // If the favoritePlantId matches the current plantId, set isStarred to true
        if (data.id?.favoritePlantId === plantId) {
          setIsStarred(true);
        }
      } catch (err) {
        console.error("Error fetching favorite status", err);
      }
    };

    fetchFavoriteStatus();
  }, [plantId,apiUrl]);

  // Toggles the favorite status of the plant
  const toggleStar = async () => {
    const newStarredState = !isStarred;
    setIsStarred(newStarredState);
    
    try {
      const response = await fetch(`${apiUrl}/user/set-favorite-plant-id`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          plantId: newStarredState ? plantId : -1, // Set to plantId when favorited, -1 when unfavorited
        }),
      });
      
      if (!response.ok) {
        throw new Error("Failed to update favorite status");
      }
      
      console.log("Favorite status updated successfully");
    } catch (err) {
      console.error("Error updating favorite:", err);
      // Revert the star state if the backend update failed
      setIsStarred(!newStarredState);
    }
  };

  // Handles search input from the SearchBar component
  const handleSearch = (searchQuery) => {
    setSelectedPlant(searchQuery);
    console.log("Searching for plant:", searchQuery);
  };

  // Fetches plant data when the component loads
  useEffect(() => {
    const fetchPlantData = async () => {
      try {
        const response = await fetch(`${apiUrl}/api/plant-details-db/${plantId}`, {
          method: "GET",
          credentials: "include",
        });
        if (!response.ok) throw new Error("Failed to fetch plant data");
        const plant = await response.json();
        setPlantData(plant);
      } catch (err) {
        console.error("Error fetching plant:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPlantData();
  }, [plantId,apiUrl]);

  return (
    <>
      <HeaderBar />
      <Layout>
        <div className={styles.body}>
          {/* Display plant name or loading state */}
          <h1>{loading ? "Loading..." : plantData?.name || "Current Plant Name"}</h1>

          {/* Display error message if any */}
          {error && <p style={{ color: "red" }}>Error: {error}</p>}

          <div className={styles.stomach}>
            <div className={styles.left}>
              <dl className={styles.plantFeatures}>
                <dt>Origin:</dt><dd>{plantData?.origin || "N/A"}</dd>
                <dt>Type:</dt><dd>{plantData?.type || "N/A"}</dd>
                <dt>Dimensions:</dt><dd>{plantData?.dimensions || "N/A"}</dd>
                <dt>Watering:</dt><dd>{plantData?.watering || "N/A"}</dd>
                <dt>Sunlight:</dt><dd>{plantData?.sunlight || "N/A"}</dd>
                <dt>Pruning Month:</dt><dd>{plantData?.pruning_month || "N/A"}</dd>
                <dt>Growth Rate:</dt><dd>{plantData?.growth_rate || "N/A"}</dd>
                <dt>Description:</dt><dd>{plantData?.description || "N/A"}</dd>
              </dl>
            </div>

            <div className={styles.right}>
              <img src={plantData?.thumbnail || 'src/assets/PlantPal_Logo.png'} alt='Plant Image' className={styles.image} />
              <button
                type="button"
                className={styles.button}
                onClick={toggleStar}
                aria-pressed={isStarred}
                title={isStarred ? "Unfavorite" : "Favorite"}
              >
                {isStarred ? "★" : "☆"}
              </button>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}

export default PlantCard;