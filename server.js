app.get('/api/tracks', async (req, res) => {
    try {
        const tracks = await Project.findAll();
        res.json(tracks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});