let arr = [27, 34, 43, 56, 67, 78, 89, 90, 100, 101];

let smallest = arr[0];

for (let i = 1; i < arr.length; i++) {
  if (arr[i] < smallest) {
    smallest = arr[i];
  }
}
console.log(smallest);
