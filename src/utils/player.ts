import { ItemStack, Player } from "@minecraft/server";

export function getSelectedItem(player: Player): ItemStack | undefined {
    const inventory = player.getComponent("minecraft:inventory");
    const container = inventory?.container;

    if (!container) return undefined;

    return container.getItem(player.selectedSlotIndex);
}
