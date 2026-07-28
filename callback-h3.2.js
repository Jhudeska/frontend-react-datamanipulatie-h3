const numbers = [1, 2, 3];

numbers.map( () => {
    console.log("Hoera!");
});


// ['Henk Jansen', 'Piet Pieters']
// naar
// ["Leerling: Henk Jansen", "Leerling: Piet Pieters"]

const students = ['Henk Jansen', 'Piet Pieters'];
const newArray = students.map((student) => {
    return 'Leerling: ' + student;
});

console.log(newArray);


// second example array with multiple attribute
const students1 = [
    {
        name : 'Henk Jansen',
        course: 'FSD Bootcamp',
    },
    {
        name: 'Piet Pieters',
        course: 'HBO Software development',
    },
    {
        name: 'Marieke Smit',
        course: 'FSD Bootcamp',
    },
];


const newArray = students1.map((student) => {
    return 'Leerling: ' + student.name;
});

console.log(newArray);


// JS arraymethoden map()
//The map methode
// for each

const students = ['Henk', 'Piet', 'Klaas', 'Fred'];

for (let i = 0; i < students.length; i++){
    students[i] = students[i] + 'je';
}

console.log(students);

// * Itereert automatisch over het gehele lengte van de array
// * Voor iedere entry wordt de anonieme functie uitgevoerd
// * Maak een nieuwe array op basis van wat je in

const outcome = students.map( () => {
    // console.log("Hoi");
    return 0;
});