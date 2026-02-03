          // generic function
function identity<T>(value: T): T {
  return value;
}

identity<string>("Hello");
identity<number>(10);



        // generic interface 
        interface ApiResponse<T> {
          data: T;
          status: number;
        }

        const response: ApiResponse<string> = {
          data: "Success",
          status: 200,
        };
