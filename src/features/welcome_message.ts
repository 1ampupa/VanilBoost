import { Player } from "@minecraft/server";
import { selectFrom } from "../utils/random";

const greetingMessage: Array<string> = [
    "Hi, ",
    "Hello, ",
    "Hey, ",
    "Wassup, ",
    "Sup, ",
    "Yo, ",
    "Greetings, ",
    "Howdy, ",
    "What's up, ",
    "Good to see you, ",
    "Good to have you here, ",
    "Nice to see you, ",
    "Look who's here, ",
    "Oh, hey, ",
    "Well, hello there, ",
    "A wild player appeared: ",
    "EVERYONE, LOOK WHO'S HERE: "
];

export function showWelcomeMessage(player: Player): void {
    player.sendMessage(selectFrom(greetingMessage) + player.name + ", welcome to the server!");
}
