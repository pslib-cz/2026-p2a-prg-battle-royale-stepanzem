import { Enemy } from "./Characters";
import { Fighter } from "./Characters";
import { Knight } from "./Characters";
import { Sorcerer } from "./Characters";
import { Beast } from "./Characters";




const combatants: Enemy[] = [
  new Fighter('Jarda', 100, 100, 10),
  new Knight('Jaromír', 100, 100, 5, 5),
  new Sorcerer(100, 100, 100, 100, 10, 70, 30),
  new Beast(100, 100, 10)
];
let round: number = 1;
while (round <= 100) {
  console.log(`Počet odehraných kol: ${round}`);
  for (let x = 0; x < combatants.length; x++) {
    if (combatants[x].isAlive === true && combatants[x].isParalyzed === false) {
      const opponent = combatants[x].pickOpponent(combatants);
      if (opponent !== null) {
        combatants[x].attack(opponent);
      }
    } else {
      combatants[x].removeParalyzed();
    }
  }
  for (let i = 0; i < combatants.length; i++) {
    console.log(combatants[i].toString());
  }
  round++;
  const numberOfAliveCharacters: Enemy[] = combatants.filter(
    (value) => value.isAlive,
  );
  if (numberOfAliveCharacters.length === 1) {
    console.log(`Vítězem se stává: ${numberOfAliveCharacters[0]}`);
    break;
  }
}
 const numberOfAliveCharacters: Enemy[] = combatants.filter(
    (value) => value.isAlive,
  );
  if(numberOfAliveCharacters.length>1){
console.log(`Remíza!`);
  }

