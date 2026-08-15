import { MealApi } from "./api/mealApi.js";
import { NutritionApi } from "./api/nutritionApi.js";
import { renderMeals, renderCategories, renderAreas, renderMealDetails, renderFoodLog, renderProducts, renderWeeklyOverview, showCustomEntryModal, } from "./ui/components.js";
import { ProductApi } from "./api/productApi.js";
const mealApi = new MealApi();
const productApi = new ProductApi();
const nutritionApi = new NutritionApi();
// /////////////*// Meal Details ////////////
function showMealDetails() {
    document.querySelector("#search-filters-section")?.classList.add("hidden");
    document.querySelector("#meal-categories-section")?.classList.add("hidden");
    document.querySelector("#all-recipes-section")?.classList.add("hidden");
    document.querySelector("#meal-details")?.classList.remove("hidden");
}
function showMealsPage() {
    document.querySelector("#search-filters-section")?.classList.remove("hidden");
    document
        .querySelector("#meal-categories-section")
        ?.classList.remove("hidden");
    document.querySelector("#all-recipes-section")?.classList.remove("hidden");
    document.querySelector("#meal-details")?.classList.add("hidden");
}
// /////////////// Start Meals App ////////////
async function startApp() {
    try {
        const meals = await mealApi.getMeals();
        const categories = await mealApi.getCategories();
        const areas = await mealApi.getAreas();
        renderMeals(meals);
        renderCategories(categories);
        renderAreas(areas);
        // ///////////////// Categories Filter //////////////
        const categoriesGrid = document.querySelector("#categories-grid");
        categoriesGrid?.addEventListener("click", async (event) => {
            const target = event.target;
            const card = target.closest(".category-card");
            if (!card)
                return;
            const category = card.dataset.category;
            if (!category)
                return;
            try {
                const filteredMeals = await mealApi.getMealsByCategory(category);
                renderMeals(filteredMeals);
            }
            catch (error) {
                console.error("Category Error:", error);
            }
        });
        // ///////////////// Search //////////////
        const searchInput = document.querySelector("#search-input");
        searchInput?.addEventListener("input", async () => {
            const query = searchInput.value.trim();
            try {
                if (!query) {
                    const allMeals = await mealApi.getMeals();
                    renderMeals(allMeals);
                    return;
                }
                const searchedMeals = await mealApi.searchMeals(query);
                renderMeals(searchedMeals);
            }
            catch (error) {
                console.error("Search Error:", error);
            }
        });
        // ///////////////// Area Filter //////////////
        const areaButtons = document.querySelectorAll(".area-btn");
        areaButtons.forEach((button) => {
            button.addEventListener("click", async () => {
                areaButtons.forEach((btn) => {
                    btn.classList.remove("bg-emerald-600", "text-white");
                    btn.classList.add("bg-gray-100", "text-gray-700");
                });
                button.classList.remove("bg-gray-100", "text-gray-700");
                button.classList.add("bg-emerald-600", "text-white");
                const area = button.dataset.area;
                try {
                    if (!area) {
                        const allMeals = await mealApi.getMeals();
                        renderMeals(allMeals);
                        return;
                    }
                    const filteredMeals = await mealApi.getMealsByArea(area);
                    renderMeals(filteredMeals);
                }
                catch (error) {
                    console.error("Area Error:", error);
                }
            });
        });
        // ///////////////// Meal Details //////////////
        const recipesGrid = document.querySelector("#recipes-grid");
        recipesGrid?.addEventListener("click", async (event) => {
            const target = event.target;
            const card = target.closest(".recipe-card");
            if (!card)
                return;
            const mealId = card.dataset.mealId;
            if (!mealId)
                return;
            try {
                const meal = await mealApi.getMealById(mealId);
                console.log("MEAL DATA:", meal);
                showMealDetails();
                renderMealDetails(meal, nutritionApi);
            }
            catch (error) {
                console.error("Meal Details Error:", error);
            }
        });
        // ///////////////// Back To Recipes //////////////
        const mealDetails = document.querySelector("#meal-details");
        mealDetails?.addEventListener("click", (event) => {
            const target = event.target;
            const backButton = target.closest("#back-to-meals-btn");
            if (!backButton)
                return;
            showMealsPage();
            window.location.hash = "meals";
        });
    }
    catch (error) {
        console.error("Start App Error:", error);
    }
}
// /////////////// Pages / Routing ////////////
function showPage(page) {
    const allSections = [
        "#search-filters-section",
        "#meal-categories-section",
        "#all-recipes-section",
        "#meal-details",
        "#products-section",
        "#foodlog-section",
    ];
    const pages = {
        meals: [
            "#search-filters-section",
            "#meal-categories-section",
            "#all-recipes-section",
        ],
        products: ["#products-section"],
        foodlog: ["#foodlog-section"],
    };
    // //////////////// Hide All Sections /////////////
    allSections.forEach((selector) => {
        document.querySelector(selector)?.classList.add("hidden");
    });
    // //////////////// Show Selected Page /////////////
    pages[page].forEach((selector) => {
        document.querySelector(selector)?.classList.remove("hidden");
    });
    // //////////////// Page Title & Description /////////////
    const pageTitle = document.querySelector("#page-title");
    const pageDescription = document.querySelector("#page-description");
    if (page === "meals") {
        if (pageTitle) {
            pageTitle.textContent = "Meals & Recipes";
        }
        if (pageDescription) {
            pageDescription.textContent =
                "Discover delicious and nutritious recipes tailored for you";
        }
    }
    if (page === "products") {
        if (pageTitle) {
            pageTitle.textContent = "Product Scanner";
        }
        if (pageDescription) {
            pageDescription.textContent =
                "Search products and check their nutrition information";
        }
    }
    if (page === "foodlog") {
        if (pageTitle) {
            pageTitle.textContent = "Food Log";
        }
        if (pageDescription) {
            pageDescription.textContent =
                "Track and monitor your daily nutrition intake";
        }
        renderFoodLog();
        renderWeeklyOverview();
    }
    // //////////////// Sidebar Active Color /////////////
    const sidebarLinks = document.querySelectorAll(".nav-link");
    sidebarLinks.forEach((link) => {
        link.classList.remove("bg-emerald-50", "text-emerald-700", "bg-orange-50", "text-orange-700", "bg-purple-50", "text-purple-700");
    });
    // //////////////// Active Link + Hash URL /////////////
    if (page === "meals") {
        sidebarLinks[0]?.classList.add("bg-emerald-50", "text-emerald-700");
        if (window.location.hash !== "#meals") {
            window.location.hash = "meals";
        }
    }
    if (page === "products") {
        sidebarLinks[1]?.classList.add("bg-orange-50", "text-orange-700");
        if (window.location.hash !== "#products") {
            window.location.hash = "products";
        }
    }
    if (page === "foodlog") {
        sidebarLinks[2]?.classList.add("bg-purple-50", "text-purple-700");
        if (window.location.hash !== "#foodlog") {
            window.location.hash = "foodlog";
        }
    }
}
// /////////////// Sidebar Navigation ////////////
const navLinks = document.querySelectorAll(".nav-link");
navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        const page = link.getAttribute("data-page");
        if (page === "meals") {
            showPage("meals");
        }
        if (page === "products") {
            showPage("products");
        }
        if (page === "foodlog") {
            showPage("foodlog");
        }
    });
});
// /////////////// Product Search ////////////
const productSearchInput = document.querySelector("#product-search-input");
const searchProductBtn = document.querySelector("#search-product-btn");
searchProductBtn?.addEventListener("click", async () => {
    const query = productSearchInput?.value.trim();
    if (!query)
        return;
    try {
        const products = await productApi.searchProducts(query);
        console.log(products[0]);
        renderProducts(products);
    }
    catch (error) {
        console.error("Product Search Error:", error);
    }
});
// /////////////// Barcode Search ////////////
const barcodeInput = document.querySelector("#barcode-input");
const lookupBarcodeBtn = document.querySelector("#lookup-barcode-btn");
lookupBarcodeBtn?.addEventListener("click", async () => {
    const barcode = barcodeInput?.value.trim();
    if (!barcode)
        return;
    try {
        const product = await productApi.getProductByBarcode(barcode);
        if (!product) {
            Swal.fire({
                icon: "error",
                title: "Product Not Found",
                text: "Unable to find this product.",
                confirmButtonColor: "#059669",
            });
            return;
        }
        console.log(product);
        renderProducts([product]);
    }
    catch (error) {
        console.error("Barcode Error:", error);
    }
});
// /////////////// Log Product ////////////
document
    .querySelector("#products-grid")
    ?.addEventListener("click", async (event) => {
    const target = event.target;
    const button = target.closest(".log-product-btn");
    if (!button)
        return;
    const barcode = button.dataset.barcode;
    if (!barcode)
        return;
    try {
        const product = await productApi.getProductByBarcode(barcode);
        if (!product) {
            Swal.fire({
                icon: "error",
                title: "Product Not Found",
                text: "Unable to find this product.",
                confirmButtonColor: "#059669",
            });
            return;
        }
        const loggedMeals = JSON.parse(localStorage.getItem("loggedMeals") || "[]");
        // ////////////////// Check Duplicate ///////////////
        const productAlreadyLogged = loggedMeals.some((item) => item.id === product.barcode && item.type === "product");
        if (productAlreadyLogged) {
            Swal.fire({
                icon: "info",
                title: "Already Logged",
                text: "This product is already in your Food Log.",
                confirmButtonColor: "#059669",
            });
            return;
        }
        // ////////////////// Create Food Log Item ///////////////
        const foodLogItem = {
            id: product.barcode,
            name: product.name,
            type: "product",
            calories: Number(product.nutrients?.calories) || 0,
            protein: Number(product.nutrients?.protein) || 0,
            carbs: Number(product.nutrients?.carbs) || 0,
            fat: Number(product.nutrients?.fat) || 0,
            date: new Date().toISOString(),
        };
        // ////////////////// Save ///////////////
        loggedMeals.push(foodLogItem);
        localStorage.setItem("loggedMeals", JSON.stringify(loggedMeals));
        // ////////////////// Update Food Log ///////////////
        renderFoodLog();
        // ////////////////// Success ///////////////
        Swal.fire({
            icon: "success",
            title: "Product Logged!",
            text: `${product.name} has been added to your Food Log.`,
            confirmButtonColor: "#059669",
        });
    }
    catch (error) {
        console.error("Log Product Error:", error);
        Swal.fire({
            icon: "error",
            title: "Something went wrong",
            text: "Unable to add this product to your Food Log.",
            confirmButtonColor: "#059669",
        });
    }
});
// /////////////// Food Log Date ////////////
function updateFoodLogDate() {
    const dateElement = document.querySelector("#foodlog-date");
    if (!dateElement)
        return;
    const today = new Date();
    dateElement.textContent = today.toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
    });
}
// /////////////// Hash Routing ////////////
function loadPageFromHash() {
    const hash = window.location.hash;
    if (hash === "#products") {
        showPage("products");
        return;
    }
    if (hash === "#foodlog") {
        showPage("foodlog");
        return;
    }
    showPage("meals");
}
window.addEventListener("hashchange", () => {
    loadPageFromHash();
});
// /////////////// Food Log Quick Actions ////////////
const quickLogButtons = document.querySelectorAll(".quick-log-btn");
quickLogButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        // Log a Meal
        if (index === 0) {
            showPage("meals");
            return;
        }
        // Scan Product
        if (index === 1) {
            showPage("products");
            setTimeout(() => {
                document.querySelector("#barcode-input")?.focus();
            }, 100);
            return;
        }
        // Custom Entry
        if (index === 2) {
            showCustomEntryModal();
        }
    });
});
// /////////////// Start App ////////////
startApp();
renderFoodLog();
updateFoodLogDate();
loadPageFromHash();
