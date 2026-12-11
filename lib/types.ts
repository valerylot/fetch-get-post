
//the student interface is one to one for our student model (from the student-api)
//even though C# writes GraduationYear, ASPNET sends camel so graduationYear works
export interface Student{
    id: number;
    name: string;
    major: string;
    graduationYear: number;
}

//There is no id because our db will create one for us 
export interface newStudent{
    name: string;
    major: string;
    graduationYear: number;
}