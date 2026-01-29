// Rick & Morty API base URL
const BASE_URL = "https://rickandmortyapi.com/api";

/* =========================
   CHARACTERS API
   ========================= */
export async function fetchCharacters(page = 1) {
  try {
    const response = await fetch(`${BASE_URL}/character?page=${page}`);
    if (!response.ok) {
      throw new Error("Characters data fetch ન થઈ શક્યું");
    }
    return await response.json();
  } catch (error) {
    console.error("fetchCharacters error:", error);
  }
}

/* =========================
   EPISODES API
   ========================= */
export async function fetchEpisodes(page = 1) {
  try {
    const response = await fetch(`${BASE_URL}/episode?page=${page}`);
    if (!response.ok) {
      throw new Error("Episodes data fetch ન થઈ શક્યું");
    }
    return await response.json();
  } catch (error) {
    console.error("fetchEpisodes error:", error);
  }
}

/* =========================
   ALIVE / DEAD FILTER API
   ========================= */
export async function fetchCharactersByStatus(status) {
  try {
    const response = await fetch(
      `${BASE_URL}/character/?status=${status}`
    );
    if (!response.ok) {
      throw new Error("Status data fetch ન થઈ શક્યું");
    }
    return await response.json();
  } catch (error) {
    console.error("fetchCharactersByStatus error:", error);
  }
}
