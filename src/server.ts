import app from "./app";
import "./workers/deliver.worker";
import "./workers/rekap.worker";

const PORT = 1500;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});