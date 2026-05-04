import app from "./app";
import config from "config";

const PORT = config.get<number>("port");

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
