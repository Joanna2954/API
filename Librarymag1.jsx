import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useLocation, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'



const Librarymag1 = () => {

  let location=useLocation()
  console.log(location.state); 

  let navigate=useNavigate()


  const [isEdit,setIsEdit]=useState(location.state?.edit||false)
  console.log(isEdit);
  


  
    let [user,setUser]=useState(

  {
  id: 0,
  title: "",
  author: "",
  genre: "",
  
  

  }
)




  function getDetails(e){
setUser({...user,[e.target.name]:e.target.value})
console.log(user);

  }



  useEffect(()=>{

    if(isEdit){
      setUser(location.state.row)
    }

  },[])
  
// function togetdetails(e) {
//   e.preventDefault();

//   if (!user.title || !user.author || !user.genre) {
//     Swal.fire("Validation Error", "All fields are required", "warning");
//     return;
//   }

//   if (isEdit) {
//     axios.post('http://92.205.109.210:8051/library/update', user)
//       .then(() => {
//         Swal.fire({
//           title: "Book updated successfully!",
//           icon: "success",
//           confirmButtonText: "OK"
//         });
//         navigate('/librarymag');
//       })
//       .catch(err => {
//         console.log(err);
//         Swal.fire("Error", "Update failed", "error");
//       });
//   } else {
//     axios.post('http://92.205.109.210:8051/library/create', user)
//       .then(() => {
//         Swal.fire({
//           title: "Book created successfully!",
//           icon: "success",
//           confirmButtonText: "OK"
//         });
//         navigate('/librarymag');
//       })
//       .catch(err => {
//         console.log(err);
//         Swal.fire("Error", "Creation failed", "error");
//       });
//   }
// }

 function togetdetails(e){
    e.preventDefault();
    console.log(user);
       if (!user.title || !user.author || !user.genre) {
    Swal.fire("Validation Error", "All fields are required", "warning");
    return;
  }


    if(isEdit){
      {
       axios.post(`http://92.205.109.210:8051/library/update/${user.bookId}`,user)
    .then(
      
Swal.fire({

            title: "Book updated successfully!",   
            icon: "success",
            confirmButtonText: "OK"
})


    )
    .catch(err=>{
      console.log(err);
      

    })

      }
    }else{
       axios.post('http://92.205.109.210:8051/library/create',user)
    .then(
      alert('user createdd successfully')
    )
    .catch(err=>{
      console.log(err);
      

    })
    }
   
   navigate('/librarymag');
  }




  return (
    <div>

  <form onSubmit={togetdetails}>
          

          
              <br></br><input placeholder='Title' name='title' onChange={getDetails} value={user.title}/><br></br>

               <br></br><input placeholder='Author' name='author' onChange={getDetails} value={user.author}/><br></br>

           <br></br> <input placeholder='Genre' name='genre' onChange={getDetails} value={user.genre}/><br></br><br></br>
            


            
              <button>{isEdit?'update':'create'}</button>
        </form>
    </div>
  )
}

export default Librarymag1