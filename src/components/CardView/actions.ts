import { fetchGetCarData } from "../../api/getCars";
import { CarModel } from "./props";

// Fazer solicitação para api
export const loadCardData = async (
  id: number,
  setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>
) => {
  const res = await fetchGetCarData(id);

  try {
    if (res) {
      setCarData(res);
    }
  } catch (error) {
    console.log(error);
  }
};

export const handlePrevItem = async (
  carData: CarModel | null,
  setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>
) => {
  let res = null;

  try {
    if (carData && carData?.id > 1) {
      res = await fetchGetCarData(carData.id - 1);
    }

    if (res) {
      setCarData(res);
    }
  } catch (error) {
    console.log(error);
  }
};

export const handleNextItem = async (
  carData: CarModel | null,
  setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>
) => {
  let res = null;

  try {
    if (carData && carData?.id < 10) {
      res = await fetchGetCarData(carData.id + 1);
    }

    if (res) {
      setCarData(res);
    }
  } catch (error) {
    console.log(error);
  }
};
