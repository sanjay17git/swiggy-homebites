
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

let tokens;
let clientInformation;
let codeVerifier;
let oauthState;
let authorizationUrl;
let client;
let transport;

const authProvider = {
    get redirectUrl() {
        return process.env.REDIRECT_URI;
    },

    get clientMetadata() {
        return {
            client_name: "HomeBites",
            redirect_uris: [process.env.REDIRECT_URI],
            grant_types: ["authorization_code"],
            response_types: ["code"],
            token_endpoint_auth_method: "none",
            scope: "mcp:tools"
        };
    },

    clientInformation() {
        return clientInformation;
    },

    saveClientInformation(info) {
        clientInformation = info;
    },

    tokens() {
        return tokens;
    },

    saveTokens(newTokens) {
        tokens = newTokens;
    },

    redirectToAuthorization(url) {
        authorizationUrl = url.toString();
    },

    saveCodeVerifier(verifier) {
        codeVerifier = verifier;
    },

    codeVerifier() {
        return codeVerifier;
    },

    state() {
        return oauthState;
    }
};

export async function startSwiggyAuth(state) {
    oauthState = state;
    authorizationUrl = null;

    client = new Client({
        name: "HomeBites",
        version: "1.0.0"
    });

    transport = new StreamableHTTPClientTransport(
        new URL(process.env.SWIGGY_MCP_URL),
        { authProvider }
    );

    try {
        await client.connect(transport);
        return null;
    } catch (error) {
        if (authorizationUrl) {
            return authorizationUrl;
        }
        throw error;
    }
}

export async function finishSwiggyAuth(code) {
    // Complete OAuth authentication
    await transport.finishAuth(code);

    // Create a fresh MCP client
    client = new Client({
        name: "HomeBites",
        version: "1.0.0"
    });

    // Create a fresh transport using saved OAuth tokens
    transport = new StreamableHTTPClientTransport(
        new URL(process.env.SWIGGY_MCP_URL),
        { authProvider }
    );

    // Establish the authenticated connection
    await client.connect(transport);

    console.log("Swiggy MCP connected successfully!");
}

export async function getSwiggyTools() {
    return await client.listTools();
}

export async function getAddresses() {
    return await client.callTool({
        name: "get_addresses",
        arguments: {}
    });
}

export async function searchRestaurants(query) {
    const addressResult = await getAddresses();

    const payload = addressResult.structuredContent;
    const data = payload?.data ?? payload;

    const addressId =
        data?.resolution?.defaultAddressId ||
        data?.addresses?.[0]?.id;

    if (!addressId) {
        throw new Error("No saved delivery address found");
    }

    const result = await client.callTool({
        name: "search_restaurants",
        arguments: {
            addressId: addressId,
            query: query
        }
    });

    if (result.isError) {
        throw new Error("Swiggy restaurant search failed");
    }

    return result.structuredContent ?? result.content;
}


export async function getRestaurantMenu(
    restaurantId,
    page = 1
) {
    const addressResult = await getAddresses();

    const payload = addressResult.structuredContent;
    const data = payload?.data ?? payload;

    const addressId =
        data?.resolution?.defaultAddressId ||
        data?.addresses?.[0]?.id;

    if (!addressId) {
        throw new Error("No saved delivery address found");
    }

    const result = await client.callTool({
        name: "get_restaurant_menu",
        arguments: {
            addressId: addressId,
            restaurantId: String(restaurantId),
            page: page,
            pageSize: 8
        }
    });

    const response = result.structuredContent;

    if (result.isError || response?.success === false) {
        throw new Error(
            response?.error?.message ||
            result.content?.[0]?.text ||
            "Unable to retrieve restaurant menu"
        );
    }

    return response?.data ?? response ?? result.content;
}

export async function searchMenu(
    query,
    diet = "all",
    offset = 0
) {
    const addressResult = await getAddresses();

    const payload = addressResult.structuredContent;
    const data = payload?.data ?? payload;

    const addressId =
        data?.resolution?.defaultAddressId ||
        data?.addresses?.[0]?.id;

    if (!addressId) {
        throw new Error("No saved delivery address found");
    }

    const result = await client.callTool({
        name: "search_menu",
        arguments: {
            addressId: addressId,
            query: query,
            vegFilter: diet === "veg" ? 1 : 0,
            offset: offset
        }
    });

    const response = result.structuredContent;

    if (result.isError || response?.success === false) {
        throw new Error(
            response?.error?.message ||
            result.content?.[0]?.text ||
            "Unable to search dishes"
        );
    }

    return response?.data ?? response ?? result.content;
}