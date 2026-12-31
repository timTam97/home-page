"use strict";

require("dotenv").config({ quiet: true });

module.exports = {
    reactStrictMode: true,
    // 90 keeps the small text in the app screenshots sharp.
    images: { qualities: [75, 90] },
    env: {
        PAGE_ID: process.env.PAGE_ID,
    },
};
