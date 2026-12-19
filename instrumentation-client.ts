import { initBotId } from "botid/client/core";

// Lets /api/contact tell people from bots without showing them a puzzle.
initBotId({ protect: [{ path: "/api/contact", method: "POST" }] });
