export abstract class Enemy {
    protected _currentHp: number;
    protected _maxHp: number;
    constructor(currentHp: number, maxHp: number;) {
    this._currentHp = currentHp;
    this._maxHp = maxHp;  
    }


get hp(): number{
return this._currentHp
}
get maxHp(): number{
    return this._maxHp
}
get isAlive(): boolean{
if(this._currentHp>0){
    return true
}
else{
    return false
}
}
receiveDamage(amount: number): void{ // to si každý potomek našteluje sám
    this._currentHp = this._currentHp - amount
}
pickOpponent(combatants: Enemy[]): Enemy | null{ // enemy dědí vsechny gettery a všechny metody.


}
attack(opponent: Enemy): void{


}
toString(): string{


}
}


export class Fighter extends Enemy{
protected _name: string;
constructor(name: string,currentHp:number,maxHp:number){
super(currentHp,maxHp)
this._name = name
}


}
export class Knight extends Fighter{
   private _shield: number;
   constructor(name: string,currentHp:number,maxHp:number){
    super(name,currentHp,maxHp)
    this._shield = Math.random() // něco
   }    
 receiveDamage(amount: number): void {
     this._currentHp = this._currentHp - amount + this._shield
 }
}


export class sorcerer extends Enemy{


}
export class Beast extends Enemy{


}
const combatants: Enemy[] = [/* různí potomci */];
// doplnit kazdou postavu
//udělat průběh

