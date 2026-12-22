import { Player } from "@minecraft/server";
import { MinecraftEffectTypes } from "@minecraft/vanilla-data"
import { selectFrom } from "../utils/random";

const randomEffects = [
    MinecraftEffectTypes.Regeneration,
    MinecraftEffectTypes.Haste,
    MinecraftEffectTypes.Speed,
    MinecraftEffectTypes.Strength,
    MinecraftEffectTypes.Resistance
]

export function applyRespawnGraceEffect(player: Player): void {

    if (!player) return;

    player.addEffect(selectFrom(randomEffects), 1200);

    player.sendMessage("You've been granted a grace effect for a minute.")
}
