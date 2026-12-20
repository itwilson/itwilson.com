import { initBotId } from "botid/client/core";

// Lets these routes tell people from bots without showing them a puzzle.
initBotId({
  protect: [
    { path: "/api/contact", method: "POST" },
    { path: "/api/artificial-ian", method: "POST" },
  ],
});
