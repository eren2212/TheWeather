import { Province, District, TurkiyeApiResponse } from "@/types/location.types";

const BASE_URL = "https://api.turkiyeapi.dev/v1";

/**
 * Fetch all provinces or search by name
 * @param searchQuery Optional search query to filter provinces by name
 * @returns Array of provinces with id, name, and coordinates
 */
export const fetchProvinces = async (
  searchQuery?: string,
): Promise<Province[]> => {
  try {
    let url = `${BASE_URL}/provinces?fields=id,name,coordinates`;

    if (searchQuery && searchQuery.trim()) {
      url += `&name=${encodeURIComponent(searchQuery.trim())}`;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const result: TurkiyeApiResponse<Province[]> = await response.json();

    if (result.status !== "OK") {
      throw new Error("API returned non-OK status");
    }

    return result.data;
  } catch (error) {
    console.error("Error fetching provinces:", error);
    throw new Error(
      "İller yüklenirken bir hata oluştu. Lütfen internet bağlantınızı kontrol edin.",
    );
  }
};

/**
 * Get a single province by ID
 * @param provinceId ID of the province
 * @returns Province data
 */
export const fetchProvinceById = async (
  provinceId: number,
): Promise<Province> => {
  try {
    const url = `${BASE_URL}/provinces/${provinceId}?fields=id,name,coordinates`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const result: TurkiyeApiResponse<Province> = await response.json();

    if (result.status !== "OK") {
      throw new Error("API returned non-OK status");
    }

    return result.data;
  } catch (error) {
    console.error("Error fetching province by ID:", error);
    throw new Error("İl bilgisi yüklenirken bir hata oluştu.");
  }
};
