import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/inventory/:userid", async (req, res) => {
    const userId = req.params.userid;

    try {
        const response = await fetch(
            `https://inventory.roblox.com/v1/users/${userId}/assets/collectibles?limit=100`
        );

        const data = await response.json();

        if (!data.data) {
            return res.json({ error: "No inventory found" });
        }

        const filtered = data.data.map(item => ({
            id: item.assetId,
            type: item.assetTypeId
        }));

        res.json(filtered);

    } catch (err) {
        res.status(500).json({ error: "Failed to fetch inventory" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
