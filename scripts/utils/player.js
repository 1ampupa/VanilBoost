export function getSelectedItem(player) {
    const inventory = player.getComponent("minecraft:inventory");
    const container = inventory?.container;
    if (!container)
        return undefined;
    return container.getItem(player.selectedSlotIndex);
}
