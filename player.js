const ROSMERTA = 1;
const TAYLOR = 2;

class player{
    constructor(character) {
        // Character is an integer, either Rosmerta or Taylor
        this.character = character;
        this.galleon = 0;
    }

    earn_money(value){
        this.galleon += value;
    }
}