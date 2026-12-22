import { Entity, Player, system, world } from "@minecraft/server";

import { showWelcomeMessage } from "./features/welcome_message"; 
import { checkPlayersHoldingItem } from "./listeners/on_holding_item";
import { applyRespawnGraceEffect } from "./features/grace_effect";
import { showPlayerDeathLocation } from "./features/death_location";

// Event subscription

world.afterEvents.worldLoad.subscribe((worldLoadEvent) => {

    world.afterEvents.playerSpawn.subscribe((event) => {
        if (event.initialSpawn) {
            showWelcomeMessage(event.player);
        } else {
            applyRespawnGraceEffect(event.player)
        }
    });

    world.afterEvents.entityDie.subscribe((event) => {
        if (event.deadEntity.typeId === "minecraft:player") {
            showPlayerDeathLocation(event.deadEntity as Player);
        }
    })

    system.runInterval(() => {
        checkPlayersHoldingItem();
    }, 0)

});
