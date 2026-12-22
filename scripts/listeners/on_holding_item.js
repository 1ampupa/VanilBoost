import { world } from "@minecraft/server";
import { getSelectedItem } from "../utils/player";
import { showReadableTimeOfDay } from "../features/clock";
import { showReadableLocation, CompassDisplayType } from "../features/compass";
export function checkPlayersHoldingItem() {
    for (const player of world.getAllPlayers()) {
        const item = getSelectedItem(player);
        if (item === undefined) {
            continue;
        }
        if (item.typeId === "minecraft:clock") {
            showReadableTimeOfDay(player);
        }
        if (item.typeId === "minecraft:compass") {
            if (player.isSneaking) {
                showReadableLocation(player, CompassDisplayType.detailed);
            }
            else {
                showReadableLocation(player, CompassDisplayType.simplified);
            }
        }
    }
}
