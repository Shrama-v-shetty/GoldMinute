// GET latest active emergency for a citizen
router.get("/citizen/:citizenId", async (req, res) => {
    try {

        const emergency = await Emergency.findOne({
            citizenId: req.params.citizenId,
            completed: false
        })
        .populate("assignedHospital", "hospitalName")
        .sort({ createdAt: -1 });

        if (!emergency) {
            return res.json(null);
        }

        res.json(emergency);

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Server error"
        });
    }
});