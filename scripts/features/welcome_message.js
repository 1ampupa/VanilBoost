const greetingMessage = [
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
function getRandomMessage() {
    return greetingMessage[+Math.floor(Math.random() * (greetingMessage.length + 1))];
}
export function showWelcomeMessage(player) {
    player.sendMessage(getRandomMessage() + player.name + ", welcome to the server!");
}
