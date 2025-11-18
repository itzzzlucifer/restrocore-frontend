"use client";
import axios from "axios";
import React, { useState } from "react";

// --- PLACEHOLDER DATA FOR POST REQUESTS ---
// NOTE: You MUST update these IDs to valid, existing IDs in your database (MongoDB)
// for the POST /api/orders request to succeed, as it references User and MenuItem IDs.

// 1. Placeholder data for creating a new User
const DUMMY_USER_DATA = {
    username: `testuser-${Date.now()}`, // Ensure uniqueness
    email: `test${Date.now()}@example.com`, // Ensure uniqueness
    password: "securePassword123",
    firstName: "Api",
    lastName: "Tester",
    role: "employee",
};

// 2. Placeholder data for creating a new Menu Item
const DUMMY_MENU_ITEM_DATA = {
    name: `Test Dish ${Date.now()}`, // Ensure uniqueness
    description: "A delicious dish for testing.",
    price: 12.99,
    category: "Main Course",
};

// 3. Placeholder data for creating a new Order
// !!! IMPORTANT: Replace with actual ObjectId strings from your DB !!!
const DUMMY_ORDER_DATA = {
    orderId: `ORD-${Math.floor(Math.random() * 100000)}`, // Ensure uniqueness
    // !!! REPLACE THESE IDs !!!
    userId: "60c72b2f91a5e100150d0a0b", // Must be a valid existing User ObjectId
    items: [
        {
            // !!! REPLACE THIS ID !!!
            menuItemId: "60c72b2f91a5e100150d0a0c", // Must be a valid existing MenuItem ObjectId
            quantity: 2,
        },
    ],
    total: 25.98, // 2 * 12.99 (for the item above)
};
// ------------------------------------------

export default function Page() {
    const [data, setData] = useState<unknown | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Helper function for API calls
    const handleApiCall = async (
        url: string,
        method: "GET" | "POST",
        body?: Record<string, unknown>
    ) => {
        setLoading(true);
        setError(null);
        setData(null);

        try {
            const response = await axios({
                method,
                url,
                data: body,
            });
            
            // Note: POST requests usually return 201 Created
            if (response.status !== 200 && response.status !== 201) {
                throw new Error(`${response.status} ${response.statusText}`);
            }

            setData(response.data);
        } catch (err: unknown) {
            // Axios errors often have the response data in err.response.data
            let errorMessage = "Unknown error occurred";
            if (axios.isAxiosError(err)) {
                errorMessage = err.response?.data?.message || err.message;
            } else if (err instanceof Error) {
                errorMessage = err.message;
            }
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    // --- GET Handlers (Existing) ---

    async function handleUserTestApi() {
        await handleApiCall("/api/users", "GET");
    }

    async function handleOrderTestApi() {
        await handleApiCall("/api/orders", "GET");
    }

    async function handleMenuTestApi() {
        // Assuming your menu routes are under /api/menu-items or /api/menu
        await handleApiCall("/api/menu", "GET");
    }

    // --- POST Handlers (New) ---

    async function handleCreateUser() {
        await handleApiCall("/api/users", "POST", DUMMY_USER_DATA);
    }

    async function handleCreateOrder() {
        // Remember to update DUMMY_ORDER_DATA with valid IDs!
        await handleApiCall("/api/orders", "POST", DUMMY_ORDER_DATA);
    }

    async function handleCreateMenu() {
        await handleApiCall("/api/menu", "POST", DUMMY_MENU_ITEM_DATA);
    }


    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
            <div className="w-full max-w-4xl bg-white rounded-xl shadow-md p-8 space-y-8">
                <header>
                    <h1 className="text-3xl font-bold text-gray-800 border-b pb-2">API Test Bench 🚀</h1>
                    <p className="mt-2 text-sm text-gray-500">
                        Test your GET (Listing) and POST (Creation) endpoints. Remember to check the console for logs!
                    </p>
                </header>

                {/* --- GET / LISTING API TESTS --- */}
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold text-gray-700">1. GET (List) Endpoints</h2>
                    <div className="flex flex-wrap gap-4">
                        <button
                            onClick={handleUserTestApi}
                            className="flex items-center gap-2 px-4 py-2 rounded-md bg-amber-500 hover:bg-amber-600 text-white font-medium shadow transition duration-150"
                            aria-label="Test GET User API"
                        >
                            Test GET /api/users
                        </button>
                        <button
                            onClick={handleOrderTestApi}
                            className="flex items-center gap-2 px-4 py-2 rounded-md bg-green-500 hover:bg-green-600 text-white font-medium shadow transition duration-150"
                            aria-label="Test GET Order API"
                        >
                            Test GET /api/orders
                        </button>
                        <button
                            onClick={handleMenuTestApi}
                            className="flex items-center gap-2 px-4 py-2 rounded-md bg-blue-500 hover:bg-blue-600 text-white font-medium shadow transition duration-150"
                            aria-label="Test GET Menu API"
                        >
                            Test GET /api/menu-items
                        </button>
                    </div>
                </div>

                <hr className="border-gray-200" />

                {/* --- POST / CREATION API TESTS --- */}
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold text-gray-700">2. POST (Create) Endpoints</h2>
                    <p className="text-sm text-red-500 font-medium">
                        *Creation tests require unique data on each call (Username, Email, Order ID, etc.).
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <button
                            onClick={handleCreateUser}
                            className="flex items-center gap-2 px-4 py-2 rounded-md bg-amber-700 hover:bg-amber-800 text-white font-medium shadow transition duration-150"
                            aria-label="Test POST User API"
                        >
                            Test POST /api/users
                        </button>
                        <button
                            onClick={handleCreateOrder}
                            className="flex items-center gap-2 px-4 py-2 rounded-md bg-green-700 hover:bg-green-800 text-white font-medium shadow transition duration-150"
                            aria-label="Test POST Order API"
                        >
                            Test POST /api/orders
                        </button>
                        <button
                            onClick={handleCreateMenu}
                            className="flex items-center gap-2 px-4 py-2 rounded-md bg-blue-700 hover:bg-blue-800 text-white font-medium shadow transition duration-150"
                            aria-label="Test POST Menu API"
                        >
                            Test POST /api/menu-items
                        </button>
                    </div>
                </div>

                <hr className="border-gray-200" />

                {/* --- RESPONSE DISPLAY (Unchanged) --- */}
                <div className="space-y-2">
                    <h2 className="text-sm font-medium text-gray-700">API Response</h2>

                    <div className="min-h-[120px] max-h-80 overflow-auto rounded-md border border-gray-100 bg-gray-50 p-4 font-mono">
                        {loading ? (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" strokeOpacity="0.2" />
                                    <path d="M22 12a10 10 0 00-10-10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                                </svg>
                                Loading...
                            </div>
                        ) : error ? (
                            <div className="text-sm text-red-600">
                                <span className="font-bold">Error:</span> {error}
                            </div>
                        ) : data ? (
                            <pre className="text-xs text-gray-800 whitespace-pre-wrap">
                                {JSON.stringify(data, null, 2)}
                            </pre>
                        ) : (
                            <div className="text-sm text-gray-500">No response yet. Click a button to call an API endpoint.</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}