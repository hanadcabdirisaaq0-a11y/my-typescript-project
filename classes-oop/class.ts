                     // class example
 class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  speak() {
    console.log(`My name is ${this.name}`);
  }
}

const p1 = new Person("Ali", 30);
p1.speak();




                      //access modifiers
class BankAccount {
  public owner: string;
  private balance: number;
  protected bankName: string = "SomBank";

  constructor(owner: string, balance: number) {
    this.owner = owner;
    this.balance = balance;
  }
}
