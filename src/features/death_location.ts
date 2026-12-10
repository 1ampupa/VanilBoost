import { Player } from "@minecraft/server";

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

function getRandomMessage(): string {
    return randomName[+Math.floor(Math.random() * (randomName.length + 1))]
}

function getPlayerDeathLocation(player: Player): string {
    const dimension = player.dimension;
    const location = player.location;
    const x = location.x;
    const y = location.y;
    const z = location.z;
    return `${dimension} at §c${x} §9${y} §a${z}§r`;
}

export function showPlayerDeathLocation(player: Player): void {
    player.sendMessage(`[${getRandomMessage()}] §Your last death location was in ${getPlayerDeathLocation(player)}`);
}
