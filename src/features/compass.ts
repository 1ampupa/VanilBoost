import { BiomeType, Player } from "@minecraft/server";

export enum CompassDisplayType {"simplified", "detailed"};

function getReadableLocation(player: Player): string {
    const location = player.location;
    const direction  = player.getViewDirection();

    const x = Math.floor(location.x);
    const y = Math.floor(location.y);
    const z = Math.floor(location.z);

    let facing: string;
    let dx = direction.x;
    let dz = direction.z;

    if (Math.abs(dx) > Math.abs(dz)) {
        facing = dx > 0 ? "East" : "West";
    } else {
        facing = dz > 0 ? "South" : "North";
    }

    return `§c${x} §9${y} §a${z}§r : ${facing}`;
}

function getReadableDetailedLocation(player: Player): string {
    const location = player.location;
    const direction  = player.getViewDirection();

    const dimension = player.dimension;
    const biome = dimension.getBiome(location);

    const x = location.x.toFixed(2);
    const y = location.y.toFixed(2);
    const z = location.z.toFixed(2);

    let facing: string;
    const yaw = Math.atan2(-direction.x, direction.z) * 180 / Math.PI;
    const pitch = -Math.asin(direction.y) * 180 / Math.PI;

    if (Math.abs(direction.x) > Math.abs(direction.z)) {
        facing = direction.x > 0 ? "East" : "West";
    } else {
        facing = direction.z > 0 ? "South" : "North";
    }

    return `${dimension.id}, ${biome.id} : §c${x} §9${y} §a${z}§r : ${facing} (§eYaw: ${yaw.toFixed(2)}° §dPitch: ${pitch.toFixed(2)}°§r)`;
}

export function showReadableLocation(player: Player, mode: CompassDisplayType): void {
    switch (mode) {
        case CompassDisplayType.simplified:
            player.onScreenDisplay.setActionBar(getReadableLocation(player));
            break;
        case CompassDisplayType.detailed:
            player.onScreenDisplay.setActionBar(getReadableDetailedLocation(player));
            break;
    }
}
