import { system, world } from "@minecraft/server";

import { showWelcomeMessage } from "./features/welcome_message"; 
import { checkPlayersHoldingItem } from "./listeners/holding_item";

// Event subscription

world.afterEvents.playerSpawn.subscribe((event) => {
    const player = event.player;

    if (event.initialSpawn) {
        showWelcomeMessage(player);
    }

});

system.runInterval(() => {
    checkPlayersHoldingItem();
}, 0)
