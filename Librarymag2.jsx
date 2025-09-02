import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { data, useNavigate } from 'react-router-dom';
import DataTable from 'react-data-table-component';
import { Button } from 'react-bootstrap';

const Librarymag2 = () => {

    let [users,setUsers]=useState()

   let navigate=useNavigate();
   function togetvalues(){
      axios('http://92.205.109.210:8051/library/borrowedbooks')
      .then(val=>{
        // console.log(val);
                console.log(val.data);

                setUsers(val.data.data)
                
        
      }) 
    }
    useEffect(()=>{
togetvalues()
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
     name:"Return",
     selector:row=><button onClick={()=>navigate('/librarymag',)}>Return</button>
   },

   
          
    

    ]
    
    


  return (



    <div>

<DataTable

columns={col}
data={users}
highlightOnHover
pagination
selectableRowsHighlight
/>
 <Button onClick={()=>   navigate('/librarymag1')}>Add More Book's Details</Button>


    </div>
  )
}

export default Librarymag2