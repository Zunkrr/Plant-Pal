console.log("Executing plant details API call");

export async function getPlantDetails(plantId, apiKey) {
  const apiUrl = `https://perenual.com/api/v2/species/details/${plantId}?key=${apiKey}`;
  try {
    const response = await fetch(apiUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!response.ok) throw new Error(`Request Error ${response.status}`);

    const data = await response.json();
    return data;
  } catch (error) {
    console.log(`Error getting Plant Details: ${error}`);
  }
}
