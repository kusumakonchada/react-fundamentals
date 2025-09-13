function Profile(){
    const name="kusuma"
    const age=19
    const isstudent=true
    return (
        <div>
            <p>name:{name}</p>
            <p>age:{age}</p>
            <p>{isstudent===true?"i am student":"i am not student"}</p>
        </div>
    )
}
export default Profile;