import { MinecraftEffectTypes } from "@minecraft/vanilla-data";
export function applyRespawnGraceEffect(player) {
    if (player === null)
        return;
    player.addEffect(MinecraftEffectTypes.Speed, 1200);
    player.addEffect(MinecraftEffectTypes.Resistance, 1200);
}
