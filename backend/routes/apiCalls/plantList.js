console.log("Executing plant list api");

export async function getPlants(apiKey) {
  const allPlants = [];

  for (let page = 2; page <= 2; page++) {
    console.log(apiKey);
    const apiUrl = `https://perenual.com/api/v2/species-list?key=${apiKey}&page=${page}`;
    console.log(apiUrl);
    try {
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        const text = await response.text(); // await the Promise
        throw new Error(`Failed request: ${response.status} - ${text}`);
      }

      console.log(response);
      const data = await response.json();
      allPlants.push(...data.data);
    } catch (error) {
      console.error("Error fetching page", page, error);
      return [];
    }
  }
  console.log(allPlants);
  return allPlants;
}
