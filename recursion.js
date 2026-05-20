function fibs(num) {
  for (let i = 0; i < num; i++)
    if (i == 0 || i == 1) {
      arr.push(i);
    } else {
      arr[i] = arr[i - 1] + arr[i - 2];
    }
  return arr;
}
function fibsRec(num) {
  console.log("This was printed recursively");

  if (num <= 2) {
    let arr = [0, 1];
    return arr;
  } else {
    let arr = fibsRec(num - 1);
    arr.push(arr[arr.length - 1] + arr[arr.length - 2]);
    return arr;
  }
}

console.log(fibsRec(5));
