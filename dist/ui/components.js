// /////////////////////////////////////////////// MEAL ///////////////////////////////////////////////
export function renderMeals(meals) {
    const recipesGrid = document.querySelector("#recipes-grid");
    const recipesCount = document.querySelector("#recipes-count");
    if (!recipesGrid)
        return;
    if (recipesCount) {
        recipesCount.textContent = `Showing ${meals.length} recipes`;
    }
    if (meals.length === 0) {
        recipesGrid.innerHTML = `
      <div class="col-span-full flex flex-col items-center justify-center py-12 text-center">
        <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
        </div>

        <p class="text-gray-500 text-lg">
          No recipes found
        </p>

        <p class="text-gray-400 text-sm mt-2">
          Try searching for something else
        </p>
      </div>
    `;
        return;
    }
    recipesGrid.innerHTML = meals
        .map((meal) => `
        <div
          class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
          data-meal-id="${meal.id}"
        >

          <div class="relative h-48 overflow-hidden">

            <img
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              src="${meal.thumbnail}"
              alt="${meal.name}"
              loading="lazy"
            />

            <div class="absolute bottom-3 left-3 flex gap-2">

              <span
                class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
              >
                ${meal.category}
              </span>

              <span
                class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
              >
                ${meal.area}
              </span>

            </div>

          </div>

          <div class="p-4">

            <h3
              class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
            >
              ${meal.name}
            </h3>

            <p class="text-xs text-gray-600 mb-3 line-clamp-2">
              Delicious recipe to try!
            </p>

            <div class="flex items-center justify-between text-xs">

              <span class="font-semibold text-gray-900">
                <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                ${meal.category}
              </span>

              <span class="font-semibold text-gray-500">
                <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                ${meal.area}
              </span>

            </div>

          </div>

        </div>
      `)
        .join("");
}
// ////////////////////////////// CATEGORIES ///////////////////////////////////////////////
export function renderCategories(categories) {
    const categoriesContainer = document.getElementById("categories-grid");
    if (!categoriesContainer)
        return;
    categoriesContainer.innerHTML = categories
        .map((category) => `
        <div
          class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
          data-category="${category.name}"
        >

          <div class="flex items-center gap-2.5">

            <div
              class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
            >

              <img
                src="${category.thumbnail}"
                alt="${category.name}"
                class="w-9 h-9 object-contain"
              />

            </div>

            <div>

              <h3 class="text-sm font-bold text-gray-900">
                ${category.name}
              </h3>

            </div>

          </div>

        </div>
      `)
        .join("");
}
// ///////////////////////AREAS ////////////////////////////////////////
export function renderAreas(areas) {
    const areasContainer = document.querySelector("#areas-container");
    if (!areasContainer)
        return;
    areasContainer.innerHTML = `
    <button
      class="area-btn px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap"
      data-area=""
    >
      All Recipes
    </button>

    ${areas
        .map((area) => `
          <button
            class="area-btn px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap"
            data-area="${area.name}"
          >
            ${area.name}
          </button>
        `)
        .join("")}
  `;
}
// //////////////// MEAL DETAILS /////////////////////////////////
export async function renderMealDetails(meal, nutritionApi) {
    const container = document.querySelector("#meal-details-container");
    if (!container)
        return;
    const thumbnail = meal.thumbnail.match(/\((.*?)\)/)?.[1] ?? meal.thumbnail;
    // Loading
    container.innerHTML = `
    <div class="max-w-7xl mx-auto">

      <button
        id="back-to-meals-btn"
        class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6"
      >
        <i class="fa-solid fa-arrow-left"></i>
        Back to Recipes
      </button>

      <div class="bg-white rounded-2xl shadow-lg p-8 text-center">

        <div class="flex items-center justify-center py-10">

          <div
            class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"
          ></div>

        </div>

        <p class="text-gray-500">
          Loading meal details...
        </p>

      </div>

    </div>
  `;
    // //////////////////////// Back Button During Loading ////////////////////////
    const loadingBackButton = document.querySelector("#back-to-meals-btn");
    loadingBackButton?.addEventListener("click", () => {
        showMealsSections();
    });
    // //////////////////////// Nutrition API//////////////////////
    let nutrition = null;
    try {
        nutrition = await nutritionApi.analyzeMeal(meal);
    }
    catch (error) {
        console.error("Nutrition Error:", error);
    }
    // ////////////////////////
    // Nutrition Values
    const calories = nutrition?.perServing?.calories ?? 0;
    const protein = nutrition?.perServing?.protein ?? 0;
    const carbs = nutrition?.perServing?.carbs ?? 0;
    const fat = nutrition?.perServing?.fat ?? 0;
    // ////////////////////////
    // Main Details
    container.innerHTML = `
    <div class="max-w-7xl mx-auto">

      <!-- Back Button -->

      <button
        id="back-to-meals-btn"
        class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6"
      >
        <i class="fa-solid fa-arrow-left"></i>
        Back to Recipes
      </button>


      <!-- Main Meal Card -->

      <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">

        <img
          src="${thumbnail}"
          alt="${meal.name}"
          class="w-full h-80 object-cover"
        />

        <div class="p-8">

          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">

            <div class="flex gap-3 flex-wrap">

              <span
                class="px-3 py-1 bg-emerald-500 text-white rounded-full"
              >
                ${meal.category}
              </span>

              <span
                class="px-3 py-1 bg-blue-500 text-white rounded-full"
              >
                ${meal.area ?? ""}
              </span>

            </div>


            <!-- Log Meal -->

            <button
              id="log-meal-btn"
              class="px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold transition-all flex items-center gap-2 justify-center"
            >
              <i class="fa-solid fa-clipboard-list"></i>
              Log This Meal
            </button>

          </div>


          <h1 class="text-3xl font-bold text-gray-900 mb-6">
            ${meal.name}
          </h1>


          <!-- Nutrition -->

          <div class="border-t border-gray-200 pt-6">

            <h2 class="text-xl font-bold text-gray-900 mb-4">
              <i class="fa-solid fa-chart-pie text-emerald-600 mr-2"></i>
              Nutrition Facts
            </h2>

            ${nutrition
        ? `
                  <div class="grid grid-cols-2 md:grid-cols-4 gap-4">

                    <div class="bg-orange-50 rounded-xl p-4 text-center">

                      <div
                        class="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2"
                      >
                        <i class="fa-solid fa-fire text-orange-500"></i>
                      </div>

                      <p class="text-2xl font-bold text-orange-600">
                        ${calories}
                      </p>

                      <p class="text-sm text-gray-500">
                        Calories
                      </p>

                    </div>


                    <div class="bg-blue-50 rounded-xl p-4 text-center">

                      <div
                        class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2"
                      >
                        <i class="fa-solid fa-dumbbell text-blue-500"></i>
                      </div>

                      <p class="text-2xl font-bold text-blue-600">
                        ${protein}g
                      </p>

                      <p class="text-sm text-gray-500">
                        Protein
                      </p>

                    </div>


                    <div class="bg-amber-50 rounded-xl p-4 text-center">

                      <div
                        class="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-2"
                      >
                        <i class="fa-solid fa-wheat-awn text-amber-500"></i>
                      </div>

                      <p class="text-2xl font-bold text-amber-600">
                        ${carbs}g
                      </p>

                      <p class="text-sm text-gray-500">
                        Carbs
                      </p>

                    </div>


                    <div class="bg-purple-50 rounded-xl p-4 text-center">

                      <div
                        class="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2"
                      >
                        <i class="fa-solid fa-droplet text-purple-500"></i>
                      </div>

                      <p class="text-2xl font-bold text-purple-600">
                        ${fat}g
                      </p>

                      <p class="text-sm text-gray-500">
                        Fat
                      </p>

                    </div>

                  </div>
                `
        : `
                  <div class="bg-gray-50 rounded-xl p-5 text-center">

                    <i class="fa-solid fa-circle-exclamation text-gray-400 text-2xl mb-2"></i>

                    <p class="text-gray-500">
                      Nutrition information is not available.
                    </p>

                  </div>
                `}

          </div>

        </div>

      </div>


      <!-- Ingredients & Instructions -->

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">


        <!-- Ingredients -->

        <div class="bg-white rounded-2xl shadow-lg p-6">

          <h2 class="text-xl font-bold mb-4">
            <i class="fa-solid fa-basket-shopping text-emerald-600 mr-2"></i>
            Ingredients
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">

            ${meal.ingredients
        .map((item) => `
                  <div class="p-3 bg-gray-50 rounded-xl">

                    <span class="font-medium">
                      ${item.measure}
                    </span>

                    ${item.ingredient}

                  </div>
                `)
        .join("")}

          </div>

        </div>


        <!-- Instructions -->

        <div class="bg-white rounded-2xl shadow-lg p-6">

          <h2 class="text-xl font-bold mb-4">
            <i class="fa-solid fa-list-check text-emerald-600 mr-2"></i>
            Instructions
          </h2>

          <div class="space-y-4">

            ${meal.instructions
        .map((instruction, index) => `
                  <div class="flex gap-4">

                    <div
                      class="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0"
                    >
                      ${index + 1}
                    </div>

                    <p class="text-gray-700">
                      ${instruction}
                    </p>

                  </div>
                `)
        .join("")}

          </div>

        </div>

      </div>


      <!-- YouTube -->

      ${meal.youtube
        ? `
            <div class="bg-white rounded-2xl shadow-lg p-6 mt-8">

              <h2 class="text-xl font-bold mb-4">
                <i class="fa-brands fa-youtube text-red-500 mr-2"></i>
                Video Tutorial
              </h2>

              <div class="aspect-video">

                <iframe
                  src="${meal.youtube.replace("watch?v=", "embed/")}"
                  class="w-full h-full rounded-xl"
                  allowfullscreen
                ></iframe>

              </div>

            </div>
          `
        : ""}

    </div>
  `;
    // Back Button
    // ////////////////////////
    const backButton = document.querySelector("#back-to-meals-btn");
    backButton?.addEventListener("click", () => {
        showMealsSections();
    });
    // //////////////////////// Log Meal
    const logButton = document.querySelector("#log-meal-btn");
    logButton?.addEventListener("click", async () => {
        try {
            // Get Logged Items
            const loggedMeals = JSON.parse(localStorage.getItem("loggedMeals") || "[]");
            // Check Duplicate
            const mealAlreadyLogged = loggedMeals.some((item) => item.id === meal.id && item.type === "meal");
            if (mealAlreadyLogged) {
                Swal.fire({
                    icon: "info",
                    title: "Already Logged",
                    text: "This meal is already in your Food Log.",
                    confirmButtonColor: "#059669",
                });
                return;
            }
            // Nutrition Required
            if (!nutrition) {
                Swal.fire({
                    icon: "error",
                    title: "Nutrition Error",
                    text: "Unable to get nutrition information for this meal.",
                    confirmButtonColor: "#059669",
                });
                return;
            }
            // Create Food Log Item
            const foodLogItem = {
                id: meal.id,
                name: meal.name,
                type: "meal",
                calories: Number(calories) || 0,
                protein: Number(protein) || 0,
                carbs: Number(carbs) || 0,
                fat: Number(fat) || 0,
                date: new Date().toISOString(),
            };
            // Save
            loggedMeals.push(foodLogItem);
            localStorage.setItem("loggedMeals", JSON.stringify(loggedMeals));
            // Update Food Log
            //
            renderFoodLog();
            //
            // Success
            //
            Swal.fire({
                icon: "success",
                title: "Meal Logged!",
                text: `${meal.name} has been added to your Food Log.`,
                confirmButtonColor: "#059669",
            });
        }
        catch (error) {
            console.error("Log Meal Error:", error);
            Swal.fire({
                icon: "error",
                title: "Something went wrong",
                text: "Unable to add this meal to your Food Log.",
                confirmButtonColor: "#059669",
            });
        }
    });
}
// ///////////////////////////////////////////////
// SHOW MEALS SECTIONS
function showMealsSections() {
    document.querySelector("#meal-details")?.classList.add("hidden");
    document.querySelector("#search-filters-section")?.classList.remove("hidden");
    document
        .querySelector("#meal-categories-section")
        ?.classList.remove("hidden");
    document.querySelector("#all-recipes-section")?.classList.remove("hidden");
}
// //////////////////////////////////////////////////////////////////////////////
// FOOD LOG
export function renderFoodLog() {
    const loggedItemsList = document.querySelector("#logged-items-list");
    if (!loggedItemsList)
        return;
    // ///////////////////////// Get LocalStorage
    const loggedMeals = JSON.parse(localStorage.getItem("loggedMeals") || "[]");
    // ////////////////////////
    // Today
    const today = new Date().toISOString().split("T")[0];
    const todayItems = loggedMeals.filter((item) => {
        return item.date.split("T")[0] === today;
    });
    // Empty State
    // ////////////////////////
    if (todayItems.length === 0) {
        loggedItemsList.innerHTML = `
      <div class="text-center py-8 text-gray-500">

        <i
          class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"
        ></i>

        <p class="font-medium">
          No meals logged today
        </p>

        <p class="text-sm">
          Add meals from the Meals page or scan products
        </p>

      </div>
    `;
    }
    else {
        loggedItemsList.innerHTML = todayItems
            .map((item) => `
          <div
            class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200"
          >

            <div class="flex items-center gap-3">

              <div
                class="w-10 h-10 rounded-lg ${item.type === "meal" ? "bg-emerald-100" : "bg-orange-100"} flex items-center justify-center"
              >

                <i
                  class="fa-solid ${item.type === "meal"
            ? "fa-utensils text-emerald-600"
            : "fa-barcode text-orange-600"}"
                ></i>

              </div>

              <div>

                <h4 class="font-semibold text-gray-900">
                  ${item.name}
                </h4>

                <p class="text-xs text-gray-500">
                  ${item.type === "meal" ? "Meal" : "Product"}
                </p>

              </div>

            </div>


            <div class="flex items-center gap-3 text-xs flex-wrap">

              <span class="font-semibold text-orange-600">
                ${Number(item.calories) || 0} kcal
              </span>

              <span class="font-semibold text-blue-600">
                ${Number(item.protein) || 0}g Protein
              </span>

              <span class="font-semibold text-amber-600">
                ${Number(item.carbs) || 0}g Carbs
              </span>

              <span class="font-semibold text-purple-600">
                ${Number(item.fat) || 0}g Fat
              </span>

              <button
                class="remove-food-btn text-red-500 hover:text-red-700"
                data-id="${item.id}"
                data-type="${item.type}"
                title="Remove"
              >
                <i class="fa-solid fa-trash"></i>
              </button>

            </div>

          </div>
        `)
            .join("");
    }
    // /////////////////////////////////////////
    // Totals
    const totals = todayItems.reduce((acc, item) => {
        acc.calories += Number(item.calories) || 0;
        acc.protein += Number(item.protein) || 0;
        acc.carbs += Number(item.carbs) || 0;
        acc.fat += Number(item.fat) || 0;
        return acc;
    }, {
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
    });
    // Progress
    updateFoodLogProgress("#calories-progress", "#calories-value", totals.calories, 2000, "kcal");
    updateFoodLogProgress("#protein-progress", "#protein-value", totals.protein, 50, "g");
    updateFoodLogProgress("#carbs-progress", "#carbs-value", totals.carbs, 250, "g");
    updateFoodLogProgress("#fat-progress", "#fat-value", totals.fat, 65, "g");
    // Items Count
    const loggedItemsTitle = document.querySelector("#logged-items-title");
    if (loggedItemsTitle) {
        loggedItemsTitle.textContent = `Logged Items (${todayItems.length})`;
    }
    // Clear All
    const clearButton = document.querySelector("#clear-foodlog");
    if (clearButton) {
        clearButton.style.display = todayItems.length > 0 ? "block" : "none";
        clearButton.onclick = () => {
            const remainingItems = loggedMeals.filter((item) => {
                return item.date.split("T")[0] !== today;
            });
            localStorage.setItem("loggedMeals", JSON.stringify(remainingItems));
            renderFoodLog();
        };
    }
    // Remove Item
    const removeButtons = document.querySelectorAll(".remove-food-btn");
    removeButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const id = button.dataset.id;
            const type = button.dataset.type;
            if (!id || !type)
                return;
            const updatedMeals = loggedMeals.filter((item) => !(item.id === id && item.type === type));
            localStorage.setItem("loggedMeals", JSON.stringify(updatedMeals));
            renderFoodLog();
        });
    });
}
// ////////////////////////////////////////////// FOOD LOG PROGRESS
function updateFoodLogProgress(progressSelector, valueSelector, current, goal, unit) {
    const progress = document.querySelector(progressSelector);
    const value = document.querySelector(valueSelector);
    const percentage = Math.min((current / goal) * 100, 100);
    if (progress) {
        progress.style.width = `${percentage}%`;
    }
    if (value) {
        value.textContent = `${Math.round(current * 10) / 10} / ${goal} ${unit}`;
    }
}
export function renderProducts(products) {
    const productsGrid = document.querySelector("#products-grid");
    const productsCount = document.querySelector("#products-count");
    if (!productsGrid)
        return;
    ////// Count
    if (productsCount) {
        productsCount.textContent = `Showing ${products.length} products`;
    }
    /////////////// Empty State
    if (products.length === 0) {
        productsGrid.innerHTML = `
      <div class="col-span-full flex flex-col items-center justify-center py-12 text-center">

        <div
          class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4"
        >
          <i class="fa-solid fa-barcode text-gray-400 text-2xl"></i>
        </div>

        <p class="text-gray-500 text-lg">
          No products found
        </p>

        <p class="text-gray-400 text-sm mt-2">
          Try another product name or barcode
        </p>

      </div>
    `;
        return;
    }
    productsGrid.innerHTML = products
        .map((product) => `
        <div
          class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all group"
          data-barcode="${product.barcode}"
        >

          <div
            class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
          >

            <img
              class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
              src="${product.image || ""}"
              alt="${product.name}"
              loading="lazy"
            />

            <div
              class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
            >
              Nutri-Score ${product.nutritionGrade || "N/A"}
            </div>

            <div
              class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
              title="NOVA ${product.novaGroup || "N/A"}"
            >
              ${product.novaGroup || "?"}
            </div>

          </div>


          <div class="p-4">

            <p
              class="text-xs text-emerald-600 font-semibold mb-1 truncate"
            >
              ${product.brand || "Unknown Brand"}
            </p>


            <h3
              class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
            >
              ${product.name}
            </h3>


            <div
              class="flex items-center gap-3 text-xs text-gray-500 mb-3"
            >

              <span>
                <i class="fa-solid fa-barcode mr-1"></i>
                ${product.barcode}
              </span>

              <span>
                <i class="fa-solid fa-fire mr-1"></i>
                ${Math.round(Number(product.nutrients?.calories) || 0)} kcal/100g
              </span>

            </div>


            <div class="grid grid-cols-4 gap-1 text-center">

              <!-- Protein -->

              <div class="bg-emerald-50 rounded p-1.5">

                <p class="text-xs font-bold text-emerald-700">
                  ${Number(product.nutrients?.protein ?? 0).toFixed(1)}g
                </p>

                <p class="text-[10px] text-gray-500">
                  Protein
                </p>

              </div>


              <!-- Carbs -->

              <div class="bg-blue-50 rounded p-1.5">

                <p class="text-xs font-bold text-blue-700">
                  ${Number(product.nutrients?.carbs ?? 0).toFixed(1)}g
                </p>

                <p class="text-[10px] text-gray-500">
                  Carbs
                </p>

              </div>


              <!-- Fat -->

              <div class="bg-purple-50 rounded p-1.5">

                <p class="text-xs font-bold text-purple-700">
                  ${Number(product.nutrients?.fat ?? 0).toFixed(1)}g
                </p>

                <p class="text-[10px] text-gray-500">
                  Fat
                </p>

              </div>


              <!-- Sugar -->

              <div class="bg-orange-50 rounded p-1.5">

                <p class="text-xs font-bold text-orange-700">
                  ${Number(product.nutrients?.sugar ?? 0).toFixed(1)}g
                </p>

                <p class="text-[10px] text-gray-500">
                  Sugar
                </p>

              </div>

            </div>


            <!-- Add To Food Log -->

            <button
              class="log-product-btn w-full mt-4 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold transition-all"
              data-barcode="${product.barcode}"
            >

              <i class="fa-solid fa-plus mr-1"></i>

              Add to Food Log

            </button>

          </div>

        </div>
      `)
        .join("");
}
// ////////////////////////////////////////////// WEEKLY OVERVIEW //////////////
export function renderWeeklyOverview() {
    const chart = document.querySelector("#weekly-chart");
    if (!chart)
        return;
    const loggedMeals = JSON.parse(localStorage.getItem("loggedMeals") || "[]");
    const today = new Date();
    const days = Array.from({ length: 7 }, (_, index) => {
        const date = new Date(today);
        date.setDate(today.getDate() - (6 - index));
        return {
            date,
            key: date.toISOString().split("T")[0],
            label: date.toLocaleDateString("en-US", {
                weekday: "short",
            }),
        };
    });
    const calories = days.map((day) => {
        return loggedMeals
            .filter((item) => item.date.split("T")[0] === day.key)
            .reduce((total, item) => total + (Number(item.calories) || 0), 0);
    });
    const protein = days.map((day) => {
        return loggedMeals
            .filter((item) => item.date.split("T")[0] === day.key)
            .reduce((total, item) => total + (Number(item.protein) || 0), 0);
    });
    const carbs = days.map((day) => {
        return loggedMeals
            .filter((item) => item.date.split("T")[0] === day.key)
            .reduce((total, item) => total + (Number(item.carbs) || 0), 0);
    });
    const fat = days.map((day) => {
        return loggedMeals
            .filter((item) => item.date.split("T")[0] === day.key)
            .reduce((total, item) => total + (Number(item.fat) || 0), 0);
    });
    chart.innerHTML = "";
    const plotly = window.Plotly;
    if (!plotly) {
        chart.innerHTML = `
      <div class="text-center text-red-400">
        <i class="fa-solid fa-triangle-exclamation text-3xl mb-2"></i>
        <p>Plotly is not loaded</p>
      </div>
    `;
        return;
    }
    const data = [
        {
            x: days.map((day) => day.label),
            y: calories,
            type: "scatter",
            mode: "lines+markers",
            name: "Calories",
        },
        {
            x: days.map((day) => day.label),
            y: protein,
            type: "scatter",
            mode: "lines+markers",
            name: "Protein",
            yaxis: "y2",
        },
    ];
    const layout = {
        margin: {
            t: 20,
            r: 50,
            l: 50,
            b: 40,
        },
        paper_bgcolor: "rgba(0,0,0,0)",
        plot_bgcolor: "rgba(0,0,0,0)",
        xaxis: {
            title: "Day",
        },
        yaxis: {
            title: "Calories",
        },
        yaxis2: {
            title: "Protein (g)",
            overlaying: "y",
            side: "right",
        },
        legend: {
            orientation: "h",
        },
        responsive: true,
    };
    plotly.newPlot(chart, data, layout, {
        responsive: true,
        displayModeBar: false,
    });
}
export function showCustomEntryModal() {
    const modal = document.createElement("div");
    modal.id = "custom-food-modal";
    modal.className =
        "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4";
    modal.innerHTML = `
    <div class="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">

      <div class="flex items-center justify-between mb-5">

        <h2 class="text-xl font-bold text-gray-900">
          Add Custom Food
        </h2>

        <button
          id="close-custom-food"
          class="text-gray-400 hover:text-gray-700 text-xl"
        >
          <i class="fa-solid fa-xmark"></i>
        </button>

      </div>

      <div class="space-y-4">

        <!-- Food Name -->

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Food Name
          </label>

          <input
            id="custom-food-name"
            type="text"
            class="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-emerald-500"
            placeholder="e.g. Chicken Sandwich"
          />
        </div>

        <!-- Calories -->

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Calories
          </label>

          <input
            id="custom-food-calories"
            type="number"
            min="0"
            step="0.1"
            class="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-emerald-500"
            placeholder="Calories"
          />
        </div>

        <!-- Protein -->

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Protein (g)
          </label>

          <input
            id="custom-food-protein"
            type="number"
            min="0"
            step="0.1"
            class="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-emerald-500"
            placeholder="Protein"
          />
        </div>

        <!-- Carbs -->

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Carbs (g)
          </label>

          <input
            id="custom-food-carbs"
            type="number"
            min="0"
            step="0.1"
            class="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-emerald-500"
            placeholder="Carbs"
          />
        </div>

        <!-- Fat -->

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Fat (g)
          </label>

          <input
            id="custom-food-fat"
            type="number"
            min="0"
            step="0.1"
            class="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-emerald-500"
            placeholder="Fat"
          />
        </div>

      </div>

      <div class="flex gap-3 mt-6">

        <button
          id="cancel-custom-food"
          class="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200"
        >
          Cancel
        </button>

        <button
          id="save-custom-food"
          class="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700"
        >
          <i class="fa-solid fa-plus mr-1"></i>
          Add Food
        </button>

      </div>

    </div>
  `;
    document.body.appendChild(modal);
    ///// Close
    const closeModal = () => {
        modal.remove();
    };
    document
        .querySelector("#close-custom-food")
        ?.addEventListener("click", closeModal);
    document
        .querySelector("#cancel-custom-food")
        ?.addEventListener("click", closeModal);
    ///*/ Save
    document.querySelector("#save-custom-food")?.addEventListener("click", () => {
        const name = document
            .querySelector("#custom-food-name")
            ?.value.trim();
        const calories = Number(document.querySelector("#custom-food-calories")
            ?.value) || 0;
        const protein = Number(document.querySelector("#custom-food-protein")?.value) || 0;
        const carbs = Number(document.querySelector("#custom-food-carbs")?.value) || 0;
        const fat = Number(document.querySelector("#custom-food-fat")?.value) || 0;
        if (!name) {
            Swal.fire({
                icon: "warning",
                title: "Food Name Required",
                text: "Please enter the food name.",
                confirmButtonColor: "#059669",
            });
            return;
        }
        if (calories <= 0) {
            Swal.fire({
                icon: "warning",
                title: "Invalid Calories",
                text: "Please enter a valid calorie value.",
                confirmButtonColor: "#059669",
            });
            return;
        }
        const loggedMeals = JSON.parse(localStorage.getItem("loggedMeals") || "[]");
        const foodLogItem = {
            id: `custom-${Date.now()}`,
            name,
            type: "custom",
            calories,
            protein,
            carbs,
            fat,
            date: new Date().toISOString(),
        };
        loggedMeals.push(foodLogItem);
        localStorage.setItem("loggedMeals", JSON.stringify(loggedMeals));
        closeModal();
        renderFoodLog();
        renderWeeklyOverview();
        Swal.fire({
            icon: "success",
            title: "Food Added!",
            text: `${name} has been added to your Food Log.`,
            confirmButtonColor: "#059669",
        });
    });
}
