let globalCount=10;

function showLocalScope()
{let localCount= 5;
console.log("Inside function - localCount:", localCount);
console.log("Inside function - globalCount:", globalCount);}

function modifyVariables()
{let localCount = 2;
    globalCount+=1;
    localCount+=3;
    console.log("Modified globalCount:",globalCount);
    console.log("Modified localCount:",localCount);}

function Student(name, age, grade)
{this.name = name;
this.age = age;
this.grade = grade;}

let student1 = new Student ("Zodwa" , 19, "Grade 12");
let student2 = new Student ("Zanele" , 17, "Grade 11");
let student3 = new Student ("Zinzi" , 18, "Grade 11");
let student4 = new Student ("Zingiswa" , 16, "Grade 10");

let school  =
{name: "Sophumelela High school",
location: "Cape Town",
students:
{total: 500,
topStudents: ["Zodwa", "Zingiswa"],
details:
{principal: "Mr. Nkosikhona",
founded:1984}}};

