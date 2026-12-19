
import express from "express";
import dotenv from "dotenv";
import crypto from "node:crypto";

import {
    startSwiggyAuth,
    finishSwiggyAuth,
    getSwiggyTools,
    getAddresses,
    searchRestaurants,
    getRestaurantMenu,
    searchMenu
} from "./swiggy-mcp.js";

dotenv.config();

const app = express();
const MCP_ENABLED =
    process.env.ENABLE_SWIGGY_MCP === "true";

function requireMCP(req, res, next) {
    if (!MCP_ENABLED) {
        return res.status(503).json({
            error: "Live Swiggy integration is disabled in this demo environment."
        });
    }

    next();
}

app.use("/auth", requireMCP);
app.use("/api/swiggy", requireMCP);
const PORT = process.env.PORT || 3000;

let pendingState = null;
let connected = false;

app.use(express.json());
app.use(express.static("public"));

app.get("/api/status", (req, res) => {
    res.json({
        status: "success",
        backend: "Running",
        swiggyEnabled: MCP_ENABLED,
        swiggyConnected: MCP_ENABLED && connected
    });
});

app.get("/auth/swiggy", async (req, res) => {
    try {
        pendingState = crypto.randomBytes(32).toString("hex");

        const url = await startSwiggyAuth(pendingState);

        if (url) {
            return res.redirect(url);
        }

        connected = true;
        res.redirect("/api/swiggy/tools");

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

app.get("/auth/callback", async (req, res) => {
    try {
        const { code, state } = req.query;

        if (!code || !pendingState || state !== pendingState) {
            return res.status(400).send(
                "Invalid OAuth callback"
            );
        }

        pendingState = null;

        await finishSwiggyAuth(code);

        connected = true;

        res.redirect("/api/swiggy/tools");

    } catch (error) {
        connected = false;

        res.status(500).json({
            error: error.message
        });
    }
});

app.get("/api/swiggy/tools", async (req, res) => {
    if (!connected) {
        return res.status(401).send("Connect Swiggy first");
    }

    try {
        const result = await getSwiggyTools();
        res.json(result);
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

app.get("/api/swiggy/addresses", async (req, res) => {
    if (!connected) {
        return res.status(401).send("Connect Swiggy first");
    }

    try {
        const result = await getAddresses();
        res.json(result.structuredContent ?? result.content);
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

app.get("/api/swiggy/search", async (req, res) => {
    if (!connected) {
        return res.status(401).json({
            error: "Connect Swiggy first"
        });
    }

    try {
        const query = String(req.query.q || "thali");

        const result = await searchRestaurants(query);

        res.json(result);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});


app.get("/api/swiggy/menu/:restaurantId", async (req, res) => {
    if (!connected) {
        return res.status(401).json({
            error: "Connect Swiggy first"
        });
    }

    try {
        const restaurantId = req.params.restaurantId;
        const page = Number(req.query.page || 1);

        if (!Number.isInteger(page) || page < 1) {
            return res.status(400).json({
                error: "Invalid page number"
            });
        }

        const result = await getRestaurantMenu(
            restaurantId,
            page
        );

        res.json(result);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

app.get("/api/swiggy/dishes", async (req, res) => {
    if (!connected) {
        return res.status(401).json({
            error: "Connect Swiggy first"
        });
    }

    try {
        const query = String(req.query.q || "").trim();
        const diet = String(req.query.diet || "all");
        const offset = Number(req.query.offset || 0);

        if (!query || query.length > 256) {
            return res.status(400).json({
                error: "Enter a valid dish name"
            });
        }

        if (!["all", "veg", "nonveg"].includes(diet)) {
            return res.status(400).json({
                error: "Invalid dietary preference"
            });
        }

        if (
            !Number.isInteger(offset) ||
            offset < 0 ||
            offset > 10000
        ) {
            return res.status(400).json({
                error: "Invalid pagination offset"
            });
        }

        const result = await searchMenu(
            query,
            diet,
            offset
        );

        res.json(result);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

app.listen(PORT, "localhost", () => {
    console.log(`HomeBites running at http://localhost:${PORT}`);
});
