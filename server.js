const express = require('express');
const axios = require('axios');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('public'));

// API Proxy สำหรับเช็คพัสดุ
app.get('/api/tracking/:id', async (req, res) => {
  try {
    const trackingNo = req.params.id;
    const response = await axios.get(`https://www.inzaithai.com/api/tracking/${trackingNo}`, {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'Mozilla/5.0'
      }
    });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});