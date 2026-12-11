"use client";

import { addStudent, getStudents } from "@/dataservices/dataservices";
import { newStudent, Student } from "@/lib/types";
import { useEffect, useState, SubmitEvent } from "react";

export default function Home() {

  //we have a variable and a setter function to alter that variable 
  //<Students[]> tells TS what will go in eventually aka our list of students
  const [students, setStudents] = useState<Student[]>([]);
  const [name, setName] = useState<string>("");
  const [major, setMajor] = useState<string>("");
  const [graduationYear, setGraduationYear] = useState<string>("");


  //message for the user either loading, error, or nothing
  const [message, setMessage] = useState<string>("Loading Students");

  const loadStudents = async (): Promise<void> => {
    try {
      //we're asking our services for our Student List
      //then we will save it to our state
      const data = await getStudents();
      setStudents(data);
      setMessage("");
    } catch (error) {
      console.error(error);
      setMessage("Couldn't load students. Check the console.");
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();

    const student: newStudent = {
      name: name,
      major: major,
      graduationYear: Number(graduationYear)
    }

    try {
      //asks the data services to POST IT, we get back saved student, with its Id
      const savedStudent = await addStudent(student);
      console.log(savedStudent);

      //get the list again, so the new student shows up
      await loadStudents();
    } catch (error) {
      console.error("Couldn't save the student. Check the console.");
      setMessage("Couldn't save the student. He's with Jacoozi now <3");
    }

  }


  return (
    <main className="mx-auto w-full max-w-2xl p-8">

      <h1 className="text-2xl font-bold">Students</h1>

      {/* We're going to need form that will run our helper function handle submits */}

      <form onSubmit={handleSubmit} className="mb-4 flex flex-wrap gap-2">
        {/* Name input that captures our anme */}
        <input type="text"
        placeholder="Name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
        className="rounded border border-gray-300 px-3 py-2"
        />

        {/* Major input that captures our major */}
        <input type="text"
        placeholder="Major"
        value={major}
        onChange={(event) => setMajor(event.target.value)}
        required
        className="rounded border border-gray-300 px-3 py-2"
        />

        {/* Graduation year input that captures our graduation year */}
        <input type="number"
        placeholder="Graduation Year"
        value={graduationYear}
        onChange={(event) => setGraduationYear(event.target.value)}
        required
        className="rounded border border-gray-300 px-3 py-2"
        />

        <button type="submit" className="rounded bg-blue-600 px-3 py-2 text white">
          Save Student
        </button>

      </form>



      {/* Show ONLY when there is a message */}
      {message !== "" && <p>{message}</p>}

      <p>Students in Database: {students.length}</p>



      {/* One <li> for each student. The ID from the DB makes a good key */}
      <ul>
        {students.map((student) => (
          <li key={student.id} className="flex justify-between border-t border-gray-200 p-y">
            <strong>{student.name}</strong>
            <span>{student.major}, Class of {student.graduationYear}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
