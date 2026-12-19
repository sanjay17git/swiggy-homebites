
(() => {
    const style = document.createElement("style");

    style.textContent = `
        #mcp-launch {
            position: fixed;
            bottom: 24px;
            right: 24px;
            background: #fc8019;
            color: white;
            padding: 15px 22px;
            border: none;
            border-radius: 40px;
            font-weight: 700;
            font-size: 14px;
            cursor: pointer;
            box-shadow: 0 6px 24px #0002;
            z-index: 900;
        }

        #mcp-panel {
            width: min(960px, 94vw);
            max-height: 85vh;
            border: none;
            border-radius: 20px;
            padding: 28px;
            color: #202820;
            background: #fff;
            font-family: inherit;
            box-shadow: 0 20px 80px #0003;
            overflow-y: auto;
        }

        #mcp-panel::backdrop {
            background: #0008;
            backdrop-filter: blur(4px);
        }

        .mcp-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 12px;
            margin-bottom: 20px;
        }

        .mcp-header h2 {
            margin: 0 0 6px;
            font-size: 26px;
        }

        .mcp-muted {
            color: #727272;
            font-size: 13px;
        }

        .mcp-search {
            display: flex;
            gap: 10px;
            margin: 20px 0;
        }

        #mcp-query {
            flex: 1;
            min-width: 0;
            padding: 14px;
            border: 1px solid #ddd;
            border-radius: 10px;
            font-size: 15px;
        }

        .mcp-button {
            background: #fc8019;
            color: white;
            border: none;
            padding: 12px 18px;
            border-radius: 10px;
            font-weight: 600;
            cursor: pointer;
        }

        .mcp-button:disabled {
            opacity: .5;
            cursor: wait;
        }

        .mcp-chips {
            display: flex;
            gap: 8px;
            flex-wrap: wrap;
            margin-bottom: 20px;
        }

        .mcp-chip {
            padding: 8px 14px;
            background: #fff;
            border: 1px solid #ddd;
            border-radius: 30px;
            cursor: pointer;
        }

        .mcp-chip:hover {
            border-color: #fc8019;
            color: #fc8019;
        }

        #mcp-results {
            display: grid;
            grid-template-columns:
                repeat(auto-fit, minmax(220px, 1fr));
            gap: 18px;
            margin-top: 18px;
        }

        .mcp-card {
            border: 1px solid #e8e8e8;
            border-radius: 16px;
            overflow: hidden;
            background: white;
        }

        .mcp-image {
            width: 100%;
            height: 165px;
            object-fit: cover;
            background: #f1f1f1;
            display: block;
        }

        .mcp-card-body {
            padding: 16px;
        }

        .mcp-card h3 {
            margin: 0 0 8px;
            font-size: 17px;
        }

        .mcp-rating {
            color: #16803d;
            font-weight: 700;
            font-size: 14px;
        }

        .mcp-price {
            font-size: 15px;
            font-weight: 600;
            margin: 10px 0;
        }

        #mcp-status {
            padding: 10px 14px;
            background: #f5f6f5;
            border-radius: 8px;
            font-size: 13px;
        }

        #mcp-close {
            border: none;
            background: #f1f1f1;
            border-radius: 50%;
            width: 36px;
            height: 36px;
            cursor: pointer;
            font-size: 20px;
        }

        #mcp-connect {
            display: inline-block;
            margin-top: 12px;
            text-decoration: none;
        }

        #mcp-sort {
            padding: 9px;
            border: 1px solid #ddd;
            border-radius: 8px;
            background: white;
        }
        .mcp-menu-btn {
            width: 100%;
            margin-top: 12px;
            padding: 11px;
            border: 1px solid #fc8019;
            border-radius: 9px;
            background: #fff;
            color: #fc8019;
            font-weight: 700;
            cursor: pointer;
            transition: 0.2s;
        }

        .mcp-menu-btn:hover {
            background: #fc8019;
            color: white;
        }

        .mcp-menu-header {
            grid-column: 1 / -1;
            padding-bottom: 18px;
            border-bottom: 1px solid #eee;
        }

        .mcp-back {
            background: #f5f5f5;
            border: none;
            border-radius: 8px;
            padding: 10px 16px;
            cursor: pointer;
            margin-bottom: 16px;
            font-weight: 600;
        }

        .mcp-filter-group {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin: 12px 0;
        }

        .mcp-filter-btn {
            border: 1px solid #ddd;
            border-radius: 25px;
            padding: 8px 15px;
            background: white;
            cursor: pointer;
            font-weight: 500;
        }

        .mcp-filter-btn.active {
            background: #fff1e5;
            border-color: #fc8019;
            color: #e56c00;
        }

        .mcp-dish-search {
            width: 100%;
            box-sizing: border-box;
            padding: 12px;
            border: 1px solid #ddd;
            border-radius: 9px;
            margin-top: 12px;
        }

        .mcp-dish-grid {
            grid-column: 1 / -1;
            display: grid;
            grid-template-columns:
                repeat(auto-fit, minmax(220px, 1fr));
            gap: 16px;
        }

        .mcp-dish-card {
            border: 1px solid #e5e5e5;
            border-radius: 14px;
            overflow: hidden;
            background: white;
        }

        .mcp-dish-card img {
            width: 100%;
            height: 160px;
            object-fit: cover;
            display: block;
        }

        .mcp-dish-body {
            padding: 15px;
        }

        .mcp-dish-body h3 {
            font-size: 16px;
            margin: 8px 0;
        }

        .mcp-dish-price {
            font-size: 20px;
            font-weight: 700;
            margin: 10px 0;
        }

        .mcp-veg {
            color: #16803d;
            font-size: 12px;
            font-weight: 700;
        }

        .mcp-nonveg {
            color: #c62828;
            font-size: 12px;
            font-weight: 700;
        }

        .mcp-bestseller {
            color: #e56c00;
            font-size: 12px;
            font-weight: 600;
        }

        .mcp-empty {
            grid-column: 1 / -1;
            padding: 35px 15px;
            text-align: center;
            background: #f8f8f8;
            border-radius: 12px;
            color: #666;
        }

        .mcp-load-more {
            grid-column: 1 / -1;
            margin: 15px auto;
            padding: 12px 25px;
            border: 1px solid #fc8019;
            background: white;
            color: #fc8019;
            border-radius: 9px;
            font-weight: 600;
            cursor: pointer;
        }

        .mcp-load-more:disabled {
            opacity: 0.5;
            cursor: wait;
        }
            .mcp-search-modes {
    display: flex;
    gap: 8px;
    margin: 12px 0;
}

.mcp-mode-btn {
    flex: 1;
    padding: 11px;
    border: 1px solid #ddd;
    border-radius: 10px;
    background: #fff;
    color: #444;
    cursor: pointer;
    font-weight: 600;
}

.mcp-mode-btn.active {
    background: #fc8019;
    color: white;
    border-color: #fc8019;
}

.mcp-global-filters {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 12px 0;
}

.mcp-global-filters select,
.mcp-global-filters input {
    flex: 1;
    min-width: 100px;
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 8px;
    background: white;
    color: #333;
}

.mcp-global-price {
    font-size: 21px;
    font-weight: 800;
    color: #235841;
    margin: 8px 0;
}

.mcp-restaurant-name {
    font-size: 13px;
    font-weight: 600;
    color: #555;
    margin: 5px 0;
}

.mcp-global-note {
    font-size: 12px;
    color: #777;
    margin: 10px 0;
    line-height: 1.5;
}
        @media (max-width: 600px) {
            #mcp-panel {
                padding: 18px;
            }

            #mcp-results {
                grid-template-columns: 1fr;
            }

            #mcp-launch {
                bottom: 16px;
                right: 16px;
            }
        }
    `;

    document.head.appendChild(style);

    const launcher = document.createElement("button");
    launcher.id = "mcp-launch";
    launcher.textContent = "✦ Smart Meal Finder";

    document.body.appendChild(launcher);

    const panel = document.createElement("dialog");
    panel.id = "mcp-panel";

    panel.innerHTML = `
        <div class="mcp-header">
            <div>
                <h2>Smart Meal Finder</h2>
                <div class="mcp-muted">
                    Powered by Swiggy MCP
                </div>
            </div>

            <button id="mcp-close"
                aria-label="Close">×</button>
        </div>

        <p>
            Home kitchen closed or meal unavailable?
            Discover alternative restaurants through Swiggy.
        </p>

        <div id="mcp-status">
            Checking Swiggy connection...
        </div>

        <a id="mcp-connect"
            class="mcp-button"
            href="/auth/swiggy"
            target="_blank"
            rel="noopener noreferrer">
            Connect Swiggy Account
        </a>

        <form id="mcp-search-form"
            class="mcp-search">

            <input id="mcp-query"
                placeholder="Search thali, idli, meals..."
                aria-label="Search food"
                value="thali"
                required>

            <button class="mcp-button"
                id="mcp-search-btn">
                Search
            </button>
        </form>

        <div class="mcp-chips">
            <button class="mcp-chip"
                data-query="thali">Thali</button>

            <button class="mcp-chip"
                data-query="south indian meals">
                South Indian
            </button>

            <button class="mcp-chip"
                data-query="idli">Idli</button>

            <button class="mcp-chip"
                data-query="homestyle">Home-style</button>

            <button class="mcp-chip"
                data-query="biryani">Biryani</button>
        </div>

        <label for="mcp-sort">Sort by: </label>

        <select id="mcp-sort">
            <option value="default">Relevance</option>
            <option value="rating">Highest rated</option>
            <option value="delivery">Fastest delivery</option>
            <option value="distance">Nearest first</option>
            <option value="price">Lowest cost for two</option>
        </select>

        <div id="mcp-results"></div>

        <p class="mcp-muted">
            Restaurant data retrieved through Swiggy MCP.
            Prices and availability may change.
            Cost for two is not an individual meal price.
            No real order will be placed here.
        </p>
    `;

    document.body.appendChild(panel);

    const get = id => document.getElementById(id);

    let restaurants = [];
    let alternativePreferences = null;
    let searchMode = "restaurants";

    let globalDishes = [];
    let globalBudget = 100;
    let globalDiet = "all";
    let globalQuery = "";
    let globalOffset = 0;
    let globalHasMore = false;
    let globalLoading = false;
    let globalRequestId = 0;
    async function checkConnection() {
        try {
            const response = await fetch("/api/status");
            const data = await response.json();

            const connected = data.swiggyConnected;

            get("mcp-status").textContent = connected
                ? "● Swiggy MCP connected"
                : "○ Connect your Swiggy account to search";

            get("mcp-status").style.color = connected
                ? "#16803d"
                : "#a65b00";

            get("mcp-connect").style.display = connected
                ? "none"
                : "inline-block";

            return connected;

        } catch {
            get("mcp-status").textContent =
                "Backend unavailable. Run node server.js";

            return false;
        }
    }

    function addText(parent, tag, value, className) {
        const element = document.createElement(tag);

        element.textContent = value;

        if (className) {
            element.className = className;
        }

        parent.appendChild(element);

        return element;
    }

    function costValue(restaurant) {
        const value = String(
            restaurant.costForTwo || ""
        ).replace(/,/g, "").match(/\d+/);

        return value ? Number(value[0]) : Infinity;
    }

    function renderResults() {
        const container = get("mcp-results");
        container.replaceChildren();

        const list = [...restaurants];
        const sort = get("mcp-sort").value;

        if (sort === "rating") {
            list.sort((a, b) =>
                (b.avgRating ?? 0) - (a.avgRating ?? 0));
        }

        if (sort === "delivery") {
            list.sort((a, b) =>
                (a.deliveryTimeMinutes ?? Infinity) -
                (b.deliveryTimeMinutes ?? Infinity));
        }

        if (sort === "distance") {
            list.sort((a, b) =>
                (a.distanceKm ?? Infinity) -
                (b.distanceKm ?? Infinity));
        }

        if (sort === "price") {
            list.sort((a, b) =>
                costValue(a) - costValue(b));
        }

        if (!list.length) {
            addText(container, "p",
                "No restaurants found. Try another search.");
            return;
        }

        list.forEach(restaurant => {
            const card = document.createElement("article");
            card.className = "mcp-card";

            if (restaurant.imageUrl) {
                try {
                    const url = new URL(restaurant.imageUrl);

                    if (
                        url.protocol === "https:" &&
                        url.hostname === "media-assets.swiggy.com"
                    ) {
                        const img = document.createElement("img");

                        img.src = url.href;
                        img.alt = restaurant.name;
                        img.className = "mcp-image";
                        img.loading = "lazy";

                        img.onerror = () => img.remove();

                        card.appendChild(img);
                    }
                } catch {
                    // Ignore invalid image URLs.
                }
            }

            const body = document.createElement("div");
            body.className = "mcp-card-body";

            addText(body, "h3", restaurant.name);

            addText(
                body,
                "div",
                `★ ${restaurant.avgRating ?? "N/A"} · ${restaurant.deliveryTimeRange || "ETA unavailable"
                }`,
                "mcp-rating"
            );

            addText(
                body,
                "p",
                restaurant.costForTwo || "Price unavailable",
                "mcp-price"
            );

            addText(
                body,
                "p",
                (restaurant.cuisines || []).join(", "),
                "mcp-muted"
            );

            addText(
                body,
                "p",
                `${restaurant.areaName || ""} · ${restaurant.distanceKm ?? "?"
                } km`,
                "mcp-muted"
            );

            addText(
                body,
                "p",
                restaurant.availabilityStatus === "OPEN"
                    ? "● Open"
                    : restaurant.availabilityStatus || "Unknown",
                "mcp-muted"
            );
            const menuButton = document.createElement("button");

            menuButton.className = "mcp-menu-btn";
            menuButton.textContent = "View Menu";

            menuButton.addEventListener("click", () => {
                openRestaurantMenu(restaurant);
            });

            body.appendChild(menuButton);

            card.appendChild(body);
            container.appendChild(card);
        });
    }

    let currentRestaurant = null;
    let menuItems = [];
    let menuPage = 1;
    let menuHasMore = false;
    let menuLoading = false;
    let menuRequestId = 0;

    let selectedBudget = Infinity;
    let selectedDiet = "all";
    let dishQuery = "";

    function setRestaurantControls(visible) {
        panel.querySelector(".mcp-search").hidden = !visible;
        panel.querySelector(".mcp-chips").hidden = !visible;

        get("mcp-sort").hidden = !visible;

        panel.querySelector(
            'label[for="mcp-sort"]'
        ).hidden = !visible;

        panel.querySelector(".mcp-search").style.display =
            visible ? "flex" : "none";

        panel.querySelector(".mcp-chips").style.display =
            visible ? "flex" : "none";
    }

    function backToRestaurants() {
        menuRequestId++;
        currentRestaurant = null;
        menuLoading = false;

        setRestaurantControls(true);

        get("mcp-status").textContent =
            `${restaurants.length} restaurants retrieved`;

        renderResults();
    }

    async function openRestaurantMenu(restaurant) {
        menuRequestId++;
        menuLoading = false;

        currentRestaurant = restaurant;
        menuItems = [];
        menuPage = 1;
        menuHasMore = false;

        selectedBudget =
            alternativePreferences?.budget ?? Infinity;

        selectedDiet =
            alternativePreferences?.diet ?? "all";

        dishQuery = "";

        setRestaurantControls(false);

        renderMenu();
        await fetchMenuPage(1);
    }

    async function fetchMenuPage(page) {
        if (menuLoading || !currentRestaurant) return;

        const requestId = menuRequestId;
        const restaurantId = currentRestaurant.id;

        menuLoading = true;

        get("mcp-status").textContent =
            "Retrieving live menu from Swiggy...";

        renderMenu();

        try {
            const response = await fetch(
                "/api/swiggy/menu/" +
                encodeURIComponent(restaurantId) +
                "?page=" + page
            );

            const data = await response.json();

            if (requestId !== menuRequestId) return;

            if (!response.ok || data.error) {
                throw new Error(
                    data.error || "Unable to load menu"
                );
            }

            const payload = data.data ?? data;

            if (!Array.isArray(payload.categories)) {
                throw new Error("Unexpected menu response");
            }

            if (payload.restaurant) {
                currentRestaurant = {
                    ...currentRestaurant,
                    ...payload.restaurant
                };
            }

            const newItems = payload.categories.flatMap(
                category =>
                    (category.items || []).map(item => ({
                        ...item,
                        category: category.title
                    }))
            );

            // Remove duplicate dishes by ID
            const uniqueItems = new Map();

            [...menuItems, ...newItems].forEach(item => {
                uniqueItems.set(item.id, item);
            });

            menuItems = [...uniqueItems.values()];

            menuPage = page;
            menuHasMore = payload.hasMore === true;

            get("mcp-status").textContent =
                `${menuItems.length} dishes loaded via Swiggy MCP`;

        } catch (error) {
            if (requestId !== menuRequestId) return;

            get("mcp-status").textContent =
                error.message;

        } finally {
            if (requestId === menuRequestId) {
                menuLoading = false;
                renderMenu();
            }
        }
    }

    function renderMenu() {
        if (!currentRestaurant) return;

        const container = get("mcp-results");

        container.replaceChildren();

        const header = document.createElement("div");
        header.className = "mcp-menu-header";

        // Back navigation
        const backButton = document.createElement("button");

        backButton.className = "mcp-back";
        backButton.textContent = "← Back to restaurants";

        backButton.onclick = backToRestaurants;

        header.appendChild(backButton);

        addText(
            header,
            "h2",
            currentRestaurant.name
        );

        addText(
            header,
            "p",
            `★ ${currentRestaurant.avgRating ?? "N/A"} Restaurant rating`,
            "mcp-rating"
        );

        addText(
            header,
            "p",
            currentRestaurant.slaString ||
            currentRestaurant.deliveryTimeRange ||
            "Delivery estimate unavailable",
            "mcp-muted"
        );

        if (currentRestaurant.isOpen === false) {
            addText(
                header,
                "p",
                "Restaurant currently closed",
                "mcp-nonveg"
            );
        }

        // Budget filters
        addText(header, "h3", "Student Budget");

        const budgetGroup = document.createElement("div");
        budgetGroup.className = "mcp-filter-group";

        const budgets = [
            { label: "All prices", value: Infinity },
            { label: "₹50 & below", value: 50 },
            { label: "₹100 & below", value: 100 },
            { label: "₹150 & below", value: 150 },
            { label: "₹200 & below", value: 200 },
            { label: "₹300 & below", value: 300 }
        ];
        if (
            alternativePreferences &&
            !budgets.some(
                b => b.value === alternativePreferences.budget
            )
        ) {
            budgets.push({
                label: `₹${alternativePreferences.budget} & below`,
                value: alternativePreferences.budget
            });
        }
        budgets.forEach(budget => {
            const button = document.createElement("button");

            button.className =
                "mcp-filter-btn" +
                (selectedBudget === budget.value
                    ? " active"
                    : "");

            button.textContent = budget.label;

            button.onclick = () => {
                selectedBudget = budget.value;
                renderMenu();
            };

            budgetGroup.appendChild(button);
        });

        header.appendChild(budgetGroup);

        // Vegetarian preference
        addText(header, "h3", "Food Preference");

        const dietGroup = document.createElement("div");
        dietGroup.className = "mcp-filter-group";

        const diets = [
            { label: "All dishes", value: "all" },
            { label: "● Veg", value: "veg" },
            { label: "● Non-veg", value: "nonveg" }
        ];

        diets.forEach(diet => {
            const button = document.createElement("button");

            button.className =
                "mcp-filter-btn" +
                (selectedDiet === diet.value
                    ? " active"
                    : "");

            button.textContent = diet.label;

            button.onclick = () => {
                selectedDiet = diet.value;
                renderMenu();
            };

            dietGroup.appendChild(button);
        });

        header.appendChild(dietGroup);

        // Dish search
        const search = document.createElement("input");

        search.className = "mcp-dish-search";
        search.placeholder = "Search dishes in this menu...";
        search.value = dishQuery;

        search.setAttribute(
            "aria-label",
            "Search restaurant menu"
        );

        search.addEventListener("input", event => {
            dishQuery = event.target.value;
            renderDishCards();
        });

        header.appendChild(search);

        addText(
            header,
            "p",
            "Prices exclude delivery charges, taxes and optional add-ons.",
            "mcp-muted"
        );

        addText(
            header,
            "p",
            "Filters apply to loaded dishes only.",
            "mcp-muted"
        );

        container.appendChild(header);

        const dishGrid = document.createElement("div");

        dishGrid.id = "mcp-dish-grid";
        dishGrid.className = "mcp-dish-grid";

        container.appendChild(dishGrid);

        renderDishCards();

        // Pagination
        if (menuHasMore || menuLoading) {
            const loadButton =
                document.createElement("button");

            loadButton.className = "mcp-load-more";

            loadButton.textContent = menuLoading
                ? "Loading dishes..."
                : "Load more dishes";

            loadButton.disabled = menuLoading;

            loadButton.onclick = () => {
                fetchMenuPage(menuPage + 1);
            };

            container.appendChild(loadButton);
        }

        // Retry if initial request failed
        if (!menuLoading && menuItems.length === 0) {
            const retry = document.createElement("button");

            retry.className = "mcp-load-more";
            retry.textContent = "Reload menu";

            retry.onclick = () => fetchMenuPage(1);

            container.appendChild(retry);
        }
    }

    function renderDishCards() {
        const grid = get("mcp-dish-grid");

        if (!grid) return;

        grid.replaceChildren();

        const query = dishQuery.toLowerCase().trim();

        const filteredItems = menuItems.filter(item => {
            const price = Number(item.price);

            if (
                item.price == null ||
                !Number.isFinite(price) ||
                price < 0
            ) {
                return false;
            }

            const budgetMatch = price <= selectedBudget;

            const dietMatch =
                selectedDiet === "all" ||
                (selectedDiet === "veg" &&
                    item.isVeg === true) ||
                (selectedDiet === "nonveg" &&
                    item.isVeg === false);

            const searchMatch =
                String(item.name || "")
                    .toLowerCase()
                    .includes(query) ||
                String(item.category || "")
                    .toLowerCase()
                    .includes(query);

            const available =
                item.inStock === 1 ||
                item.inStock === true;

            return budgetMatch &&
                dietMatch &&
                searchMatch &&
                available;
        });

        // Cheapest dishes first
        filteredItems.sort(
            (a, b) => Number(a.price) - Number(b.price)
        );

        addText(
            grid,
            "p",
            `${filteredItems.length} matching dishes`,
            "mcp-muted"
        ).style.gridColumn = "1 / -1";

        if (!filteredItems.length) {
            const empty = document.createElement("div");

            empty.className = "mcp-empty";

            empty.textContent = menuLoading
                ? "Loading menu..."
                : menuHasMore
                    ? "No matching dishes in the loaded menu. Load more dishes or change your filters."
                    : "No matching dishes. Try another budget, food preference or restaurant.";

            grid.appendChild(empty);
            return;
        }

        filteredItems.forEach(item => {
            const card = document.createElement("article");

            card.className = "mcp-dish-card";

            // Real Swiggy dish image
            if (item.imageUrl) {
                try {
                    const url = new URL(item.imageUrl);

                    if (
                        url.protocol === "https:" &&
                        url.hostname === "media-assets.swiggy.com"
                    ) {
                        const image =
                            document.createElement("img");

                        image.src = url.href;
                        image.alt = item.name;
                        image.loading = "lazy";

                        image.onerror = () => image.remove();

                        card.appendChild(image);
                    }
                } catch {
                    // Ignore invalid image URLs
                }
            }

            const body = document.createElement("div");

            body.className = "mcp-dish-body";

            // Veg / Non-veg indicator
            if (item.isVeg === true) {
                addText(body, "div", "● VEG", "mcp-veg");
            } else if (item.isVeg === false) {
                addText(body, "div", "● NON-VEG", "mcp-nonveg");
            }

            // Bestseller
            if (item.isBestseller) {
                addText(
                    body,
                    "div",
                    "★ Bestseller",
                    "mcp-bestseller"
                );
            }

            // Dish name
            addText(body, "h3", item.name);

            // Actual item price in rupees
            addText(
                body,
                "div",
                `₹${Number(item.price).toLocaleString("en-IN")}`,
                "mcp-dish-price"
            );

            // Separate dish rating
            if (item.rating) {
                addText(
                    body,
                    "div",
                    `★ ${item.rating} Dish rating`,
                    "mcp-rating"
                );
            }

            // Description
            if (item.description) {
                addText(
                    body,
                    "p",
                    item.description,
                    "mcp-muted"
                );
            }

            // Menu category
            addText(
                body,
                "p",
                item.category || "",
                "mcp-muted"
            );

            addText(
                body,
                "div",
                "● In stock",
                "mcp-veg"
            );

            if (item.hasVariants || item.hasAddons) {
                addText(
                    body,
                    "p",
                    "Customization may affect price",
                    "mcp-muted"
                );
            }

            card.appendChild(body);
            grid.appendChild(card);
        });
    }
    function setupDishSearch() {
        const searchBar = panel.querySelector(".mcp-search");

        if (!searchBar || get("mcp-search-modes")) return;

        const modes = document.createElement("div");
        modes.id = "mcp-search-modes";
        modes.className = "mcp-search-modes";

        modes.innerHTML = `
        <button id="mcp-mode-restaurants"
            class="mcp-mode-btn active">
            Restaurants
        </button>

        <button id="mcp-mode-dishes"
            class="mcp-mode-btn">
            Find dishes
        </button>
    `;

        searchBar.before(modes);

        const filters = document.createElement("div");

        filters.id = "mcp-global-filters";
        filters.className = "mcp-global-filters";

        filters.innerHTML = `
        <input
            id="mcp-global-budget"
            type="number"
            min="1"
            max="10000"
            value="100"
            placeholder="Max budget ₹"
            aria-label="Maximum dish price"
        >

        <select id="mcp-global-diet"
            aria-label="Dietary preference">

            <option value="all">All dishes</option>
            <option value="veg">Vegetarian</option>
            <option value="nonveg">Non-vegetarian</option>

        </select>
    `;

        searchBar.after(filters);

        filters.style.display = "none";

        get("mcp-mode-restaurants").onclick = () => {
            setSearchMode("restaurants");
        };

        get("mcp-mode-dishes").onclick = () => {
            setSearchMode("dishes");
        };

        get("mcp-global-budget").onchange = () => {
            const value = Number(
                get("mcp-global-budget").value
            );

            if (value > 0 && value <= 10000) {
                globalBudget = value;

                if (searchMode === "dishes") {
                    renderGlobalDishes();
                }
            }
        };

        get("mcp-global-diet").onchange = () => {
            globalDiet = get("mcp-global-diet").value;

            if (searchMode === "dishes") {
                searchGlobalDishes(
                    get("mcp-query").value
                );
            }
        };
    }


    function setSearchMode(mode) {
        searchMode = mode;

        globalRequestId++;
        globalLoading = false;

        menuRequestId++;
        menuLoading = false;
        currentRestaurant = null;

        setRestaurantControls(true);

        get("mcp-mode-restaurants").classList.toggle(
            "active",
            mode === "restaurants"
        );

        get("mcp-mode-dishes").classList.toggle(
            "active",
            mode === "dishes"
        );

        get("mcp-global-filters").style.display =
            mode === "dishes" ? "flex" : "none";

        const sort = get("mcp-sort");

        const sortLabel = panel.querySelector(
            'label[for="mcp-sort"]'
        );

        if (sort) {
            sort.style.display =
                mode === "dishes" ? "none" : "";
        }

        if (sortLabel) {
            sortLabel.style.display =
                mode === "dishes" ? "none" : "";
        }

        get("mcp-results").replaceChildren();

        if (mode === "dishes") {
            searchGlobalDishes(
                get("mcp-query").value || "thali"
            );
        } else {
            searchFood(
                get("mcp-query").value || "thali"
            );
        }
    }


    async function searchGlobalDishes(
        query,
        append = false
    ) {
        query = String(query || "").trim();

        if (!query || globalLoading) return;

        if (!await checkConnection()) return;

        const budget = Number(
            get("mcp-global-budget").value
        );

        if (
            !Number.isFinite(budget) ||
            budget <= 0 ||
            budget > 10000
        ) {
            get("mcp-results").textContent =
                "Please enter a valid budget.";

            return;
        }

        globalBudget = budget;
        globalDiet = get("mcp-global-diet").value;

        if (!append) {
            globalDishes = [];
            globalOffset = 0;
            globalHasMore = false;
            globalQuery = query;
        }

        const requestId = ++globalRequestId;

        globalLoading = true;

        const results = get("mcp-results");

        if (!append) {
            results.textContent =
                "Finding matching dishes on Swiggy...";
        } else {
            renderGlobalDishes();
        }

        try {
            const params = new URLSearchParams({
                q: query,
                diet: globalDiet,
                offset: String(globalOffset)
            });

            const response = await fetch(
                "/api/swiggy/dishes?" + params
            );

            const payload = await response.json();

            if (!response.ok || payload.error) {
                throw new Error(
                    payload.error || "Search failed"
                );
            }

            if (
                requestId !== globalRequestId ||
                searchMode !== "dishes"
            ) return;

            const data = payload.data ?? payload;

            if (!Array.isArray(data.items)) {
                throw new Error(
                    "Unexpected dish response format"
                );
            }

            const existing = new Set(
                globalDishes.map(d =>
                    d.restaurant_id + "-" + d.menu_item_id
                )
            );

            data.items.forEach(dish => {
                const key =
                    dish.restaurant_id + "-" +
                    dish.menu_item_id;

                if (!existing.has(key)) {
                    globalDishes.push(dish);
                    existing.add(key);
                }
            });

            const next = Number(data.nextOffset);

            globalHasMore =
                data.hasMore === true &&
                Number.isInteger(next) &&
                next > globalOffset &&
                next <= 10000;

            if (globalHasMore) {
                globalOffset = next;
            }

            globalLoading = false;

            renderGlobalDishes();

        } catch (error) {
            if (requestId !== globalRequestId) return;

            globalLoading = false;

            if (append) {
                renderGlobalDishes();

                addText(
                    results,
                    "p",
                    error.message,
                    "mcp-muted"
                );
            } else {
                results.textContent =
                    "Unable to search dishes: " +
                    error.message;
            }
        }
    }


    function renderGlobalDishes() {
        const results = get("mcp-results");

        results.replaceChildren();

        const matches = globalDishes
            .filter(dish => {
                const price = Number(dish.price);

                const validPrice =
                    dish.price != null &&
                    Number.isFinite(price) &&
                    price > 0 &&
                    price <= globalBudget;

                const inStock =
                    dish.inStock === 1 ||
                    dish.inStock === true;

                const dietMatch =
                    globalDiet === "all" ||
                    (
                        globalDiet === "veg" &&
                        dish.isVeg === true
                    ) ||
                    (
                        globalDiet === "nonveg" &&
                        dish.isVeg === false
                    );

                return validPrice &&
                    inStock &&
                    dietMatch;
            })
            .sort((a, b) =>
                Number(a.price) - Number(b.price) ||
                Number(b.rating || 0) -
                Number(a.rating || 0)
            );

        addText(
            results,
            "h3",
            matches.length +
            " matching dishes under ₹" +
            globalBudget
        );

        addText(
            results,
            "p",
            "Searched " + globalDishes.length +
            " dishes for " + globalQuery +
            ". Prices exclude delivery fees, " +
            "taxes and customizations.",
            "mcp-global-note"
        );

        const grid = document.createElement("div");
        grid.className = "mcp-dish-grid";

        if (!matches.length) {
            addText(
                results,
                "p",
                globalHasMore
                    ? "No matching dishes in the loaded results. Load more dishes or increase your budget."
                    : "No matching dishes found. Try another food or increase your budget.",
                "mcp-empty"
            );
        }

        matches.forEach(dish => {
            const card = document.createElement("article");
            card.className = "mcp-dish-card";

            if (
                typeof dish.imageUrl === "string" &&
                dish.imageUrl.startsWith(
                    "https://media-assets.swiggy.com/"
                )
            ) {
                const image = document.createElement("img");

                image.src = dish.imageUrl;
                image.alt = dish.name;
                image.loading = "lazy";

                image.onerror = () => image.remove();

                card.appendChild(image);
            }

            const body = document.createElement("div");
            body.className = "mcp-dish-body";

            addText(
                body,
                "span",
                dish.isVeg === true
                    ? "● Vegetarian"
                    : dish.isVeg === false
                        ? "● Non-vegetarian"
                        : "Diet not specified",
                dish.isVeg === true
                    ? "mcp-veg"
                    : dish.isVeg === false
                        ? "mcp-nonveg"
                        : "mcp-muted"
            );

            addText(
                body,
                "h3",
                dish.name
            );

            addText(
                body,
                "p",
                "₹" + Number(dish.price).toLocaleString("en-IN"),
                "mcp-global-price"
            );

            addText(
                body,
                "p",
                dish.restaurant_name || "Restaurant",
                "mcp-restaurant-name"
            );

            addText(
                body,
                "p",
                dish.restaurant_area || "",
                "mcp-muted"
            );

            if (dish.rating) {
                addText(
                    body,
                    "p",
                    "★ " + dish.rating + " dish rating",
                    "mcp-muted"
                );
            }

            if (dish.restaurant_rating) {
                addText(
                    body,
                    "p",
                    "★ " + dish.restaurant_rating +
                    " restaurant rating",
                    "mcp-muted"
                );
            }

            if (dish.deliveryTimeRange) {
                addText(
                    body,
                    "p",
                    "Delivery: " + dish.deliveryTimeRange,
                    "mcp-muted"
                );
            }

            if (dish.isBestseller) {
                addText(
                    body,
                    "span",
                    "Bestseller",
                    "mcp-bestseller"
                );
            }

            card.appendChild(body);
            grid.appendChild(card);
        });

        results.appendChild(grid);

        if (globalHasMore || globalLoading) {
            const more = document.createElement("button");

            more.className = "mcp-load-more";

            more.textContent = globalLoading
                ? "Loading dishes..."
                : "Load more dishes";

            more.disabled = globalLoading;

            more.onclick = () => {
                searchGlobalDishes(globalQuery, true);
            };

            results.appendChild(more);
        }
    }
    async function searchFood(query) {
        if (searchMode === "dishes") {
            return searchGlobalDishes(query);
        }
        if (!await checkConnection()) return;

        menuRequestId++;
        currentRestaurant = null;
        menuItems = [];
        menuLoading = false;

        setRestaurantControls(true);

        const button = get("mcp-search-btn");

        button.disabled = true;
        button.textContent = "Searching...";

        get("mcp-results").textContent =
            "Finding restaurants through Swiggy MCP...";

        try {
            const response = await fetch(
                "/api/swiggy/search?q=" +
                encodeURIComponent(query)
            );

            const data = await response.json();

            if (!response.ok || data.error) {
                throw new Error(data.error || "Search failed");
            }

            const payload = data.data ?? data;

            restaurants = payload.restaurants || [];

            get("mcp-status").textContent =
                `${restaurants.length} restaurants retrieved` +
                " through Swiggy MCP";

            renderResults();

        } catch (error) {
            restaurants = [];

            get("mcp-results").textContent =
                error.message;

        } finally {
            button.disabled = false;
            button.textContent = "Search";
        }
    }


    window.openSmartMealFinder = async function (options = {}) {

        if (typeof customer === "function" && !customer()) {
            return;
        }

        alternativePreferences = {
            budget: Number(options.budget) || 100,
            diet: options.diet || "all"
        };

        const query = options.query || "thali";

        menuRequestId++;
        currentRestaurant = null;
        menuItems = [];
        menuLoading = false;
        restaurants = [];

        setRestaurantControls(true);

        get("mcp-query").value = query;

        get("mcp-results").replaceChildren();

        if (!panel.open) {
            panel.showModal();
        }

        if (!await checkConnection()) {

            addText(
                get("mcp-results"),
                "p",
                "Connect your Swiggy account, then press Search to continue.",
                "mcp-muted"
            );

            return;
        }

        await searchFood(query);
    };

    launcher.addEventListener("click", async () => {

        if (typeof customer === "function" && !customer()) {
            return;
        }

        alternativePreferences = null;

        menuRequestId++;
        currentRestaurant = null;
        menuItems = [];
        menuLoading = false;
        restaurants = [];

        setRestaurantControls(true);

        get("mcp-results").replaceChildren();

        get("mcp-query").value = "thali";

        if (!panel.open) {
            panel.showModal();
        }

        await checkConnection();
    });


    get("mcp-close").addEventListener("click", () => {
        panel.close();
    });

    get("mcp-search-form").addEventListener(
        "submit",
        event => {
            event.preventDefault();
            searchFood(get("mcp-query").value.trim());
        }
    );

    panel.querySelectorAll(".mcp-chip").forEach(button => {
        button.addEventListener("click", () => {
            get("mcp-query").value = button.dataset.query;
            searchFood(button.dataset.query);
        });
    });

    get("mcp-sort").addEventListener(
        "change",
        renderResults
    );

    window.addEventListener("focus", () => {
        if (panel.open) checkConnection();
    });
    setupDishSearch();
})();
