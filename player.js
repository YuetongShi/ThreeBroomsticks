const ROSMERTA = 1;
const TAYLOR = 2;

class Player{
    constructor(character) {
        // Character is an integer, either Rosmerta or Taylor
        this.character = character;
        this.galleon = 0;
    }

    earnMoney(value){
        this.galleon += value;
    }
}