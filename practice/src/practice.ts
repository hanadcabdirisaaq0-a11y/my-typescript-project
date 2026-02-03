//any
let sales = 123_456_122;
let course = "typescript";
let is_published = true;

function render(document: any) {
  return;
  console.log(document);
}

//array

let numbers: number[] = [1, 3, 5];
numbers.forEach((n) => n.toFixed);
console.log(numbers);

//tuples  // good for two vlue cases

let user: [number, string] = [15, "Hanad"];

//enums   represents lis of related concepts #
enum Size {
  small = 5,
  medium,
  large,
}
let mysize: Size = Size.large;
console.log(mysize);

// funtions

function calculatetax(income: number, taxyear = 2025): number {
  if (taxyear < 2020) return income * 1.8;
  return income * 1.5;
}
calculatetax(10_000);


//objects

let employee: {
    readonly id: number
    name: string
    retire: (date: Date) =>
} = {
    id: 1,
    name: "hanad",
    retire: (date: Date) => {
    console.log(date);
    }
}



