// const numbers = [1,2,3,4,5];

// const newNumbers= numbers.filter(element => element%2===0)
// console.log(newNumbers);

//là người lớn (18+)
const human = [
    {
        name: 'sang',
        age: 17,
    },
    {
        name: 'anh',
        age: 18,
    },
    {
        name: 'truc',
        age: 19,
    },
]
const isAdult = human.filter(element => element.age >= 18).map(element => element.name);
console.log(isAdult);