const express = require('express');
const cors = require('cors');
require('dotenv').config();
const ministerioRoutes = require('./routes/ministerio.routes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/ministerio-agricultura', ministerioRoutes);

const PORT = process.env.PORT || 3306;
app.listen(PORT, () => {
  console.log(`🚀 API corriendo en puerto ${PORT}`);
});
