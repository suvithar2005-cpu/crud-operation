import {useState,useEffect} from "react";
import axios from "axios";
function Student(){
    const[Student,setStudent]=useState([]);
    const[id,setId]=useState("");
    const[name,setName]=useState("");
    const[course,setCourse]=useState("");
    const[dept,setdept]=useState("");
    useEffect(()=>{
        getStudent();
    })
    function getStudent(){
        axios.get("http://localhost:3000/student")
        .then((response)=>{
            setStudent(response.data);
        }).catch ((error)=>{
            Console.log("data not found");
        })
    }
    function addStudent(){
        axios.post("http://localhost:3000/student",{
            name:name,
            course:course,
            dept:dept
        }).then(()=>{
            getStudent();
            setName("");
            setCourse("");
            setDept("");
        })
    }
    return(
        <div style={{textAlign:"center"}}>
            <h1>Student Information</h1>
            <br />
            <input type="text" placeholder="Enter name" value={name} onChange={(e)=>{
                setName(e.target.value);
            }}/>
            <br/> <br />
             <input type="text" placeholder="Enter course" value={course} onChange={(e)=>{
                setCourse(e.target.value);
            }}/>
             <br/> <br />
             <input type="text" placeholder="Enter dept" value={dept} onChange={(e)=>{
                setDept(e.target.value);
            }}/>
            <br/> <br />
            <button onClick={addStudent}> Add Data</button>
            <button style ={{marginLeft:"10px"}}>Update data</button>
            <br/> <br/>
            <table border="1" align="center" cellPadding="10">
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Course</th>
                    <th>Dept</th>
                    <th>Edit</th>
                    <th>Delete</th>
                </tr>
            </thead>
            
            <tbody>
                {
                    Student.map((student)=>(
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td>{student.course}</td>
                            <td>{student.dept}</td>
                            <td> 
                                <button> Edit </button>
                                </td>
                                <td>
                                    <button>Delete</button>
                                </td>
                        </tr>
                    ))
                }
            </tbody>
            </table>
        </div>
    )
}
export default Student;
