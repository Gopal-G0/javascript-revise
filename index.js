// let str = 'Gopal';
// console.log(str);

// console.log(str[2]);

// assigning str's 3rd character from p --> P
// str[2] = 'P';
// console.log(str[2]);

// // which it fails to assign, because in js, primitive dataTypes are immutables

// console.log(str);

// --> Non Primitive data types are mutable --> means their values can be changed..

let arr = [10,12,14,16];
console.log(arr);

// Here, i am adding in the original array, and it will be changed
arr.push(23);
console.log(arr);

// it will console --> [10,12,14,16,23]