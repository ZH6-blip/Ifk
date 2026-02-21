import app from "./app";
import { env } from "./config/env";

app.listen(env.port, () => {
  // Keeping logs minimal for low-end deployment targets.
  console.log(`IFK backend running on ${env.port}`);
});
