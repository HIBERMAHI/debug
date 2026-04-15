function cleanDatabase(recordIds) {
// Requirement: Remove all odd numbers from the array
for (let i = 0; i < recordIds.length; i++) {
if (recordIds[i] % 2 !== 0) {
recordIds.splice(i, 1);
}
}
return recordIds;
}
// Test Case
const data = [1, 3, 4, 6, 7, 9, 10];
const cleaned = cleanDatabase(data);
console.log("Final Array:", cleaned);

// looping backward
function cleanDatabase(recordIds) {
// Requirement: Remove all odd numbers from the array
for (let i =  recordIds.length -1;i>=0; i--) {
if (recordIds[i] % 2 !== 0) {
recordIds.splice(i, 1);
}
}
return recordIds;
}
const data1 = [1, 3, 4, 6, 7, 9, 10];
const cleaned1 = cleanDatabase(...data1);
console.log("Final Array:", cleaned1);

// Test Case
// method 2 
function cleanDatabaseImmutable(recordIds){
    return recordIds.filter(id => id % 2 === 0);
}
const data2 = [1, 3, 4, 6, 7, 9, 10];
const cleaned2 = cleanDatabase(data2);
console.log("Final Array:", cleaned2);



// FIX 1: Looping backwards to safely remove elements
// When using splice() in a forward loop, elements shift left,
// causing the next element to be skipped.
// By looping from the end to the beginning, index shifting
// does not affect the elements we have not yet checked,
// ensuring all items are processed correctly.

// FIX 2: Creating a new array (immutable approach)
// Instead of modifying the original array, we create a new one
// and only add elements that meet the condition.
// This avoids issues caused by index shifting when removing items,
// ensuring no elements are skipped and making the code safer and cleaner.