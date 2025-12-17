function delayResult(value: string, delay: number): Promise<string> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
}

export async function runSequentialPromises(): Promise<void> {
  const result1 = await delayResult("First", 1000);
  console.log(result1);

  const result2 = await delayResult("Second", 500);
  console.log(result2);

  const result3 = await delayResult("Third", 300);
  console.log(result3);
}


function asyncToUpperCase(str: string): Promise<string> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(str.toUpperCase());
    }, 500);
  });
}

export async function processStrings(strings: string[]): Promise<void> {
  const results = await Promise.all(
    strings.map(str => asyncToUpperCase(str))
  );
  console.log(results);
}


function successPromise(value: string): Promise<string> {
  return Promise.resolve(value);
}

function errorPromise(): Promise<string> {
  return Promise.reject(new Error("Something went wrong"));
}

export async function runParallelWithError(): Promise<void> {
  try {
    const results = await Promise.all([
      successPromise("OK 1"),
      errorPromise(),
      successPromise("OK 2")
    ]);
    console.log(results);
  } catch (error) {
    console.log("Error caught:", (error as Error).message);
  }
}


function numberDelay(value: number): Promise<number> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(value);
    }, value);
  });
}

export async function processNumbers(numbers: number[]): Promise<void> {
  const results = await Promise.all(
    numbers.map(num => numberDelay(num))
  );
  console.log(results);
}
