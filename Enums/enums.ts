enum Direction {
  Up,
  Down,
  Left,
  Right,
}

let move: Direction = Direction.Up;
console.log(move); // 0

//enum in afunctio
enum TrafficLight {
  Red,
  Yellow,
  Green,
}

function action(light: TrafficLight) {
  if (light === TrafficLight.Red) {
    console.log("Stop");
  }
}

//enum is switch statement 
enum PaymentStatus {
  Paid,
  Pending,
  Failed,
}

function checkPayment(status: PaymentStatus) {
  switch (status) {
    case PaymentStatus.Paid:
      console.log("Payment successful");
      break;
    case PaymentStatus.Pending:
      console.log("Waiting for payment");
      break;
    case PaymentStatus.Failed:
      console.log("Payment failed");
      break;
  }
}
