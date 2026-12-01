/*
  Available drinks: butter beer, gilly water, herbal tea, mulled mead, pumpkin juice
  Available soft toppings: cream, honey drizzle, lollipop drizzle, mystery drizzle
  Available hard toppings: chocolate crunch, cinnamon, Earl Grey zest, lemon zest
  Available cakes: caramel, chocolate, honey, lemon, scone, strawberry, sugarplum
*/

class Order {
    constructor(customerId) {
        // Timestamps (arriveTime recorded now; takeTime & serveTime pending)
        this.arriveTime = Date.now();
        this.takeTime = null;
        this.serveTime = null;

        // Customer ID
        this.customer = customerId;

        // Default scores (100 for each of the 4 dimensions)
        this.scores = {
            wait: 100,
            drink: 100,
            topping: 100,
            cake: 100,
            total: 100,
        };

        // Fetch customers.json directly and assign matched order items
        fetch('customers.json')
            .then((res) => res.json())
            .then((customers) => {
                // Search customer by id
                const target = customers.find((c) => c.id === this.customer);
                if (target) {
                    this.drink = target.drink;
                    this.softTopping = target.softTopping;
                    this.hardTopping = target.hardTopping;
                    this.cake = target.cake;
                }
                else
                    throw Error("Customer id does not exist!")
            });
    }

    takeOrder(){
        this.takeTime = Date.now();
        if(this.arriveTime === null)
            throw Error("Did not record customer arrive time!")
    }

    serveOrder(drink, topping, cake) {
        // Drink, cake are strings, topping is list
        this.serveTime = Date.now();
        if (this.takeTime === null) {
            throw Error("Did not record customer take order time!");
        }

        // Drink: only 1 item allowed, exact match = 100, otherwise 0
        this.scores.drink = (drink === this.drink) ? 100 : 0;

        // Cake: only 1 item allowed, exact match = 100, otherwise 0
        this.scores.cake = (cake === this.cake) ? 100 : 0;

        // Topping: indexOf finds the first occurrence of the target topping
        const index = topping.indexOf(topping);
        if (index === -1) {
            // The ordered topping is not in the list
            this.scores.topping = 0;
        } else if (topping.length === 1 && index === 0) {
            // Only contains this exact topping
            this.scores.topping = 100;
        } else {
            // Items before target deduct 40 each; items after target deduct 15 each
            const beforeCount = index;
            const afterCount = topping.length - 1 - index;
            const penalty = beforeCount * 40 + afterCount * 15;
            this.scores.topping = Math.max(0, 100 - penalty);
        }

        // Calculate waiting score across two phases, time is in milliseconds (per 1/1000s)
        const takeWaitSeconds = (this.takeTime - this.arriveTime) / 1000;
        const serveWaitSeconds = (this.serveTime - this.takeTime) / 1000;

        let timePenalty = 0
        // From arrive to take Order: 2 mins grace period, then 1 penalty per 5s, penalty rounded up
        if(takeWaitSeconds > 120)
            timePenalty += Math.ceil((takeWaitSeconds - 120) / 5);

        // From take order to serve: 5 mins grace period, then 1 penalty per 10s, penalty rounded up
        if(serveWaitSeconds > 300)
            timePenalty += Math.ceil((takeWaitSeconds - 120) / 10);

        this.scores.wait = Math.max(0, 100 - timePenalty);

        // Calculate the average: total score, score round down
        const sum = this.scores.wait + this.scores.drink + this.scores.topping + this.scores.cake;
        this.scores.total = Math.floor(sum / 4);
    }
}
