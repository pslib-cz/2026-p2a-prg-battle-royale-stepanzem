export abstract class Enemy {
  protected _currentHp: number;
  protected _maxHp: number;
  protected _paralyzed: boolean;
  protected _damage: number;
  constructor(currentHp: number, maxHp: number, damage: number) {
    this._currentHp = currentHp;
    this._maxHp = maxHp;
    this._paralyzed = false;
    this._damage = damage;
  }

  get hp(): number {
    return this._currentHp;
  }

  get maxHp(): number {
    return this._maxHp;
  }
  get isAlive(): boolean {
    if (this._currentHp > 0) {
      return true;
    } else {
      return false;
    }
  }
  receiveDamage(amount: number): void {
    let HpAfterDamage = this._currentHp - amount;
    if (HpAfterDamage < 0) {
      HpAfterDamage = 0;
    }
    this._currentHp = HpAfterDamage;
  }
  pickOpponent(combatants: Enemy[]): Enemy | null {
    let canContinue: boolean = false;
    for (let i = 0; i < combatants.length; i++) {
      if (combatants[i].isAlive && combatants[i] !== this) {
        canContinue = true;
        break;
      }
    }
    if (canContinue !== true) {
      return null;
    } else {
      while (true) {
        let randomIndex: number = Math.floor(Math.random() * combatants.length);
        let currentEnemy = combatants[randomIndex];
        if (currentEnemy !== this && currentEnemy.isAlive) {
          return currentEnemy;
        }
      }
    }
  }
  abstract attack(opponent: Enemy): void;

  toString(): string {
    return `${this.constructor.name} ${this._currentHp}/${this._maxHp} `;
  }
  get isParalyzed(): boolean {
    if (this._paralyzed === true) {
      return true;
    } else {
      return false;
    }
  }
  removeParalyzed(): void {
    this._paralyzed = false;
  }
  public paralyze(): void {
    this._paralyzed = true;
  }
}

export class Fighter extends Enemy {
  protected _name: string;
  constructor(name: string, currentHp: number, maxHp: number, damage: number) {
    super(currentHp, maxHp, damage);
    this._name = name;
  }
  attack(opponent: Enemy): void {
    let HpOfOppponent = opponent.hp;
    opponent.receiveDamage(this._damage);
    let realDamage = HpOfOppponent - opponent.hp;
    console.log(
      `${this.constructor.name} "${this._name}" dal ${realDamage} damage ${opponent.constructor.name}`,
    );
  }
  toString(): string {
    return ` ${super.toString()} - ${this._name}`;
  }
}
export class Knight extends Fighter {
  private _shield: number;
  constructor(
    name: string,
    currentHp: number,
    maxHp: number,
    shield: number,
    damage: number,
  ) {
    super(name, currentHp, maxHp, damage);
    this._shield = shield;
  }
  receiveDamage(amount: number): void {
    amount = amount - this._shield;
    if (amount < 0) {
      amount = 0;
    }

    super.receiveDamage(amount);
  }
}

export class Sorcerer extends Enemy {
  private _mana: number;
  private _maxMana: number;
  private _powerOfMagicAttack: number;
  private _costOfMagicAttack: number;
  constructor(
    currentHp: number,
    maxHp: number,
    mana: number,
    maxMana: number,
    damage: number,
    magicAttack: number,
    costMagic: number,
  ) {
    super(currentHp, maxHp, damage);
    this._mana = mana;
    this._maxMana = maxMana;
    this._costOfMagicAttack = costMagic;
    this._powerOfMagicAttack = magicAttack;
  }
  toString(): string {
    return ` ${super.toString()} Mana:${this._mana}/${this._maxMana} `;
  }
  attack(opponent: Enemy): void {
    let HpOfOpponent: number = opponent.hp;

    if (this._mana >= this._costOfMagicAttack) {
      this._mana = this._mana - this._costOfMagicAttack;
      opponent.receiveDamage(this._powerOfMagicAttack);
      let realDamage = HpOfOpponent - opponent.hp;
      console.log(
        `${this.constructor.name}  dal ${realDamage} damage ${opponent.constructor.name} s použití kouzla`,
      );
    } else {
      opponent.receiveDamage(this._damage);
      let realDamage = HpOfOpponent - opponent.hp;
      console.log(
        `${this.constructor.name}  dal ${realDamage} damage ${opponent.constructor.name} bez použití kouzla`,
      );
    }
  }
}
export class Beast extends Enemy {
  constructor(currentHp: number, maxHp: number, damage: number) {
    super(currentHp, maxHp, damage);
  }

  attack(opponent: Enemy): void {
    let HpOfOpponent: number = opponent.hp;
    if (Math.random() < 0.3) {
      opponent.paralyze();
      opponent.receiveDamage(this._damage);
      let realDamage = HpOfOpponent - opponent.hp;
      console.log(
        `${this.constructor.name}  dal ${realDamage} damage ${opponent.constructor.name} s paralyzací`,
      );
    } else {
      opponent.receiveDamage(this._damage);
      let realDamage = HpOfOpponent - opponent.hp;
      console.log(
        `${this.constructor.name}  dal ${realDamage} damage ${opponent.constructor.name} bez paralyzace`,
      );
    }
  }
}

