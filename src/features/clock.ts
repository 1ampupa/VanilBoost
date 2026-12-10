import { world, Player } from "@minecraft/server";

function getReadableTimeOfDay(player: Player): string {
    const time = world.getTimeOfDay();
    const day = world.getDay();
    let timeSymbol; 

    if (time >= 23000) { // Dawn
        timeSymbol = "§6Dawn";
    } else if (time >= 0 && time < 6000) { // Morning
        timeSymbol = "§eMorning";
    } else if (time >= 6000 && time < 7000) { // Noon
        timeSymbol = "§eNoon";
    } else if (time >= 7000 && time < 11000) { // Afternoon
        timeSymbol = "§eAfternoon";
    } else if (time >= 11000 && time < 12000) { // Evening
        timeSymbol = "§6Evening";
    } else if (time >= 12000 && time < 18000) { // Night
        timeSymbol = "§9Night";
    } else if (time >= 18000 && time < 23000) { // Midnight
        timeSymbol = "§9Midnight";
    }
    
    const totalMinutes = Math.floor(time * 60 / 1000);

    let hour: any = ((Math.floor(totalMinutes / 60) + 6) % 24);
    let minute: any = (totalMinutes % 60);

    if (hour <= 9) {
        hour = "0" + hour;
    }

    if (minute <= 9) {
        minute = "0" + minute;
    }

    return(`Day ${day} : ${timeSymbol} ${hour}:${minute}§r`);  
}

export function showReadableTimeOfDay(player: Player): void {
    player.onScreenDisplay.setActionBar(getReadableTimeOfDay(player));
}
