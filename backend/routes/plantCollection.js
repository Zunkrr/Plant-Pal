import express from "express";
import "dotenv/config";
import { getPlantDetails } from "./apiCalls/plantDetails.js";
import { getPlants } from "./apiCalls/plantList.js";
import authMiddleware from "../middleware/authMiddleware.js";
import pool from "../config/database.js";

const router = express.Router();

const apiKeyArray = [
  process.env.API1,
  //   process.env.API2,
  //   process.env.API3,
  //   process.env.API4,
  //   process.env.API5,
  //   process.env.API6,
];

/**
 * Get a list of all the plants with the page passed in as a query param
 * returns plants and info about pages
 */
router.get("/plant-collection", async (req, res) => {
    console.log("Executing plant details API call");
    try{
        // if page=all, return complete plant list
        if (req.query.page?.toString().toLowerCase().trim() === "all") {
          const [plants] = await pool.execute("SELECT * FROM plants");
        
          return res.json({
            plants: plants.map(p => ({
              id: p.plant_id,
              name: p.name,
              family: p.family,
              image: p.thumbnail
            })),
            page: "all",
            totalPages: 1,
            total: plants.length
          });
        }

        // else, load based on page number
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 30;
        const offset = (page - 1) * limit;

        const [plants] = await pool.execute(
            "SELECT * FROM plants LIMIT ? OFFSET ?",
            [limit, offset]
        );

        const plantFields = plants.map((plant) => ({
                id: plant.plant_id || "Unknown",
                name: plant.name || "Unknown",
                family: plant.family || "Unknown",
                image: plant.thumbnail || "Unknown",
        }));

        const [rows] = await pool.execute("SELECT COUNT(*) as total FROM plants");
        const total = rows[0]?.total || 0;

        res.json({
            plants: plantFields,
            page,
            totalPages: Math.ceil(total / limit),
        });
    }catch(error){
        console.error("Error in /plant-collection:", error);
        return res.status(500).json({ error: "Failed to fetch plant from the DB" });
    }
})

router.get("/plant-details", (req, res) => {
  const plantId = req.body;
  if (plantId < 1)
    return res.status(400).json({ error: "Plant ID must be greater than 0" });

  const plant = getPlantDetails(plantId);

  const plantFields = {
    plant_id: plant.id,
    name: plant.common_name,
    origin: plant.origin,
    type: plant.type,
    dimensions: plant.dimensions,
    watering: plant.watering,
    wateringFrequency: plant.watering_general_benchmark,
    sunlight: plant.sunlight,
    pruningMonth: plant.pruning_month,
    growthRate: plant.growth_rate,
    description: plant.description,
  };

  console.log(plantFields);
  return plantFields;
});

/**
 * Get single plant details by ID from plant_details table
 */
router.get("/plant-details-db/:id", async (req, res) => {
  const plantId = Number(req.params.id);
  
  if (!plantId || plantId < 1) {
    return res.status(400).json({ error: "Invalid plant ID" });
  }
  console.log("Executing plant details API call");
  try {
    const [rows] = await pool.execute(
      "SELECT * FROM plant_details WHERE plant_id = ?",
      [plantId]
    );
    
    if (rows.length === 0) {
      return res.status(404).json({ error: "Plant not found" });
    }
    
    res.json(rows[0]);
  } catch (error) {
    console.error("Error fetching plant_details:", error);
    res.status(500).json({ error: "Failed to fetch plant details from database" });
  }
});

export default router;
