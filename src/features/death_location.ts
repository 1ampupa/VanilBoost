import { Player, PlayerPermissionLevel } from "@minecraft/server";
import { selectFrom } from "../utils/random";

const randomName = [
    "Death",
    "Grim Reaper",
    "Angel of Death",
    "Dark Angel",
    "Soul Collector",
    "Harbinger of Death",
    "Azrael",
    "Thanatos",
    "La Muerte",
    "Hel",
    "Yama"
]

function getPlayerDeathLocation(player: Player): string {
    const dimension = player.dimension.id;
    const location = player.location;
    const x = Math.floor(location.x);
    const y = Math.floor(location.y);
    const z = Math.floor(location.z);
    return `${dimension} at §c${x} §9${y} §a${z}§r`;
}

export function showPlayerDeathLocation(player: Player): void {
    player.sendMessage(`§c[${selectFrom(randomName)}] §rYour last death location was in ${getPlayerDeathLocation(player)}.`);
}
