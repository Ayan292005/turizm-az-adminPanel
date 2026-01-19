export type MutateHotelDto = {
  hotelName: string;
  hotelDescriptionAz: string;
  hotelDescriptionEn: string;
  hotelDescriptionRu: string;
  stars: number;
  primaryImage: string;
  hotelImages: string[];
  country: string;
  city: string;
  address: string;
};
