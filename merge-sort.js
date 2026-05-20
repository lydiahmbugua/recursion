function mergeSort(arr) {
  //[0,7,4,2,6,8]
  let leftArr,
    rightArr,
    newArr = [];

  if (arr.length == 1) {
    return arr;
  } else {
    leftArr = arr.slice(0, Math.floor(arr.length / 2));
    rightArr = arr.slice(Math.floor(arr.length / 2));
    let newLeft = mergeSort(leftArr);
    let newRight = mergeSort(rightArr);
    while (newLeft.length > 0 && newRight.length > 0) {
      if (newLeft[0] < newRight[0]) {
        newArr.push(newLeft.shift());
      } else {
        newArr.push(newRight.shift());
      }
    }

    newArr = newArr.concat(newLeft, newRight);
    return newArr;
  }
}
console.log(mergeSort([0, 7, 4, 10, 5, 8, 33]));
