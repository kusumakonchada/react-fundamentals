import "./UseAvatar.css"
function UseAvatar(person){
    return(
        <div className="id">
            <img src="download (1).jpg" alt="img" />
        <p className="identity">{person.name}</p>
        <p>course:{person.course}</p>
        <p>rollno:{person.rollno}</p>
        <p>bloodGroup:{person.bloodgroup}</p>
        <p>dob:{person.dob}</p>
        </div>
    )
}
export default UseAvatar;