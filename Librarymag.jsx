import React, { useEffect, useState } from 'react'
import { data, useNavigate } from 'react-router-dom';
import axios from 'axios'
import DataTable from 'react-data-table-component';
import { Button } from 'react-bootstrap';
import Swal from 'sweetalert2'

const Librarymag = () => {
 let [user,setUser]=useState()
//  let [val,setVal]=useState()
   
    let navigate=useNavigate();

 function getUser(){

axios("http://92.205.109.210:8051/library/getall")
.then(val=>{
// console.log(val);
console.log(val);

       setUser(val.data.data)

})
 }





    useEffect(()=>{
getUser()
    },[])





    let col=[
      {
       name:'BookId',
        selector:row=>row.bookId
      },
      {
        name:'title',
        selector:row=>row.title
      },
      {
        name:'author',
        selector:row=>row.author
      },
      {
        name:'genre',
        selector:row=>row.genre
      },
         {
        name:'availabilityStatus',
        selector:row=>row.availabilityStatus
      },


     

      
   {
     name:"Edit",
     selector:row=><button onClick={()=>navigate('/librarymag1',{state:{row,edit:true}})}>Edit</button>
   },

   {
            name:'Delete',
            selector:row=><button onClick={()=>deleteUser(row.bookId)}>Delete</button>
        },
         {
        name:'Borrow',
         selector:row=><button onClick={()=>borrowBook(row.bookId)}>Borrow</button>
      },
       {
        name:'Return',
         selector:row=><button onClick={()=>retn(row.bookId)}>Return</button>
      },

    

    ]
      

   
 function borrowBook(id){
        console.log(id);
        let f=prompt('enter name of borrwer')
        axios.post('http://92.205.109.210:8051/library/borrow',{
          bookId:id,
          date:new Date(),
          name:f

        })
        .then( res=>{getUser()
          
            
            Swal.fire({
       title: 'Borrow',
       text: "Book borrowed",
       icon: "success" ,
})


 })

        

    }


    function deleteUser(id){
        console.log(id);
        
        axios.post(`http://92.205.109.210:8051/library/delete/${id}`)
        .then(
            // alert('user deleted successfully')
            Swal.fire({
  title: "Delete!",
  text: "User deleted successfully",
  icon: "success"
})


        )

          getUser()
        

    }

    function retn(bookid){
      axios.post('http://92.205.109.210:8051/library/returnbook',{
        bookId:bookid,
      })
      .then(res=>{
        getUser()
        alert("returned")
      })
    }

  return (
    <div>

<DataTable

columns={col}
data={user}
highlightOnHover
pagination
selectableRowsHighlight
/>
 <Button onClick={()=>   navigate('/librarymag1')}>Add More Book's Details</Button>

    </div>
  )
}

export default  Librarymag 