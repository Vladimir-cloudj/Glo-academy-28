"use strict";

const carSelect = document.getElementById("carSelect");
const carInfo = document.getElementById("carInfo");

const getCarsData = async () => {
  try {
    const response = await fetch("cars.json");

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Ошибка загрузки данных:", error);
    showError(`Не удалось загрузить данные: ${error.message}`);
    return null;
  }
};

const populateSelect = (cars) => {
  carSelect.innerHTML = '<option value="">-- Выберите тачку --</option>';

  cars.forEach((car) => {
    const option = document.createElement("option");
    option.value = car.brand.toLowerCase();
    option.textContent = car.brand.toUpperCase();
    carSelect.appendChild(option);
  });
};

const findCarByBrand = (cars, brand) => {
  return cars.find((car) => car.brand.toLowerCase() === brand.toLowerCase());
};

const showCarInfo = (car) => {
  if (!car) {
    carInfo.innerHTML = '<span class="placeholder">выбери тачку</span>';
    return;
  }

  carInfo.innerHTML = `
        <div class="car-info">
            <h2> Тачка ${car.brand.toUpperCase()} ${car.model}</h2>
            <p class="price">Цена: ${car.price.toLocaleString("ru-RU")}$</p>
        </div>
    `;
};

const showError = (message) => {
  carInfo.innerHTML = `
        <div class="error">
            <strong>Ошибка:</strong> ${message}
        </div>
    `;
};

const showLoading = () => {
  carInfo.innerHTML = '<div class="loading">⏳ Загрузка...</div>';
};

const init = async () => {
  showLoading();

  const data = await getCarsData();

  if (!data || !data.cars) {
    return;
  }

  populateSelect(data.cars);

  carInfo.innerHTML = '<span class="placeholder">выбери тачку</span>';

  carSelect.addEventListener("change", function () {
    const selectedBrand = this.value;

    if (!selectedBrand) {
      showCarInfo(null);
      return;
    }

    const car = findCarByBrand(data.cars, selectedBrand);
    showCarInfo(car);
  });
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
