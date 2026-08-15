import app from './app';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 StudySwap Backend Server listening on http://localhost:${PORT}`);
  console.log(`📡 API Base Endpoint: http://localhost:${PORT}/api`);
});
