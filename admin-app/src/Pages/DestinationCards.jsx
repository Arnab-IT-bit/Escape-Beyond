

import { styled,  Box, Button, TableContainer, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material'
import React, { useEffect, useState } from 'react'
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ViewCard from '../component/Editors/DestinationEditor/ManageCards/ViewCard';
import { getCards,addCard, updateCard, deleteCard } from '../apis/destCardApis';

import CreateCard from '../component/Editors/DestinationEditor/ManageCards/CreateCard';
import EditCard from '../component/Editors/DestinationEditor/ManageCards/EditCard';
import DeleteCard from '../component/Editors/DestinationEditor/ManageCards/DeleteCard';
import { useSnackbar } from '../component/Alearts/SnackbarContext';



export default function DestinationCards() {
  const [viewOpen, setViewOpen] = useState(false);
  const {showSnackbar} = useSnackbar()

  const [selectedCard, setSelectedCard] = useState(null)
  const handleViewOpen = (card)=> {
    setViewOpen(true)
    setSelectedCard(card)
  }
  // loaction where the data comming from the backend it will stiore inside this
  const [cardList, setCardList] = useState([])
  // make fetch funtion thet brings the data from the backend
  const fetchCards = async() => {
    try {
      const res = await getCards();
      console.log(res.data)
       console.log(
    "Fetched heading:",
    res.data.dest.find(card => card._id === selectedCard?._id)
  );
      setCardList(res.data.dest)
    } catch (error) {
      console.log(error)
    }
  }
  // call the fetch to brin/ show the data whenever the component get mounts
  useEffect(() => {fetchCards()}, [])

  // add card section==========================================================
  const [addOpen, setAddOpen] = useState(false)
  const handleAddOpen = () => {
    setAddOpen(true)
  }
  const handleAdd = async(cardData) => {
    try {

      const formData = new FormData(); // a way of creation of key/value pair used in mulipart/form-data
      formData.append("heading", cardData.title);
      formData.append("desc", cardData.description);
      formData.append("status", cardData.status);
      formData.append("image", cardData.image)

      await addCard(formData)
       fetchCards();
      setAddOpen(false)
      showSnackbar("Destination added.")
      
    } catch (error) {
      console.log(error)
    }
  }

  // edit card ==========================
  const [editOpen, setEditOpen] = useState(false)
  const handleEditCard = async(updatedData) => {
     console.log("updatedData =", updatedData);
    try {
      const formData = new FormData();
    formData.append("heading", updatedData.heading);
    formData.append("desc", updatedData.desc);
    if (updatedData.image) {
      formData.append("image", updatedData.image);
    }
    
    await updateCard(updatedData._id ,formData)
  
    fetchCards()
    setEditOpen(false)
    showSnackbar("Updated Successfully")

    } catch (error) {
      console.log(error)
    }

  }

  // deletecard =======================================================
  const [deleteOpen, setDeleteOpen] = useState(false)
  const handleDelete = async(card) => {
    try {
      await deleteCard(card._id)
      fetchCards()
      setDeleteOpen(false)
      showSnackbar("Deleted successfully", "error")
    } catch (error) {
      console.log(error)
    }
  } 

  return (
    <DestinationCardWrapper>

      <Button 
        variant='contained'
        onClick={() => handleAddOpen()}
      >
        Add Card
      </Button>
      <TableContainer sx={{marginTop:"20px"}}>
        <Table>
          <TableHead className='table-head'sx={{
                    bgcolor:"#1866ee!important",
                    "& .MuiTableCell-root": {
              color: "#fff",
              fontWeight: 400,
              fontSize:15
            },
                    
          }} >
            <TableRow>
              <TableCell align='center' > ID </TableCell>
              <TableCell align='center' > IMAGE </TableCell>
              <TableCell align='center'>TITLE</TableCell>
              <TableCell align='center'> STATUS </TableCell>
              <TableCell align='center'>ACTIONS</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {
              cardList.map((item, index) => (
                <TableRow sx={{
                  bgcolor: (index) %2 ==0 ?"#ffffff" : "#F5F5F5"
                }} >
                  <TableCell align='center'> {index+1} </TableCell>
                  <TableCell align='center' > <img src={`http://localhost:5000/uploads/destCards/${item.image}`} alt="" srcset=""  style={{width:"60px", height:"60px"}} /> </TableCell>
                  <TableCell align='center'> <TextWrapper><h3> {item.heading} </h3></TextWrapper> </TableCell>
                  <TableCell align="center">
                    <span
                      style={{
                        backgroundColor:
                          item.status?.trim().toLowerCase() === "active"
                            ? "#DCFCE7"
                            : "#FEE2E2",
                        color:
                          item.status?.trim().toLowerCase() === "active"
                            ? "#166534"
                            : "#B91C1C",
                        padding: "6px 14px",
                        borderRadius: "999px",
                        fontSize: "13px",
                        fontWeight: 600,
                        display: "inline-block",
                        minWidth: "70px",
                        textAlign: "center",
                      }}
                    >
                      {item.status}
                    </span>
                  </TableCell>
                  <TableCell align='center'>
                    <ActionsWrapper>
                      <Button  variant='outlined' onClick={() => handleViewOpen(item)} sx= {{borderColor: "#2563EB",
                            color: "#2563EB",
                            fontWeight: 600,
                            "&:hover": {
                              backgroundColor: "#DBEAFE",
                              borderColor: "#1D4ED8",
                            },
                        }}>
                        <RemoveRedEyeIcon/>
                      </Button>
                      <Button variant='outlined' onClick={() => {setSelectedCard(item); setEditOpen(true);console.log(item)}}
                      sx={{
                        backgroundColor: "#FFFBEB",
                        borderColor: "#D97706",
                        color: "#D97706",
                        fontWeight: 600,
                        "&:hover": {
                          backgroundColor: "#FEF3C7",
                          borderColor: "#B45309",
                      }}}>
                        <EditIcon/>
                      </Button>
                      <Button variant='outlined' onClick={() => {setSelectedCard(item); setDeleteOpen(true)}}  sx={{
                        backgroundColor: "#FEF2F2",
                        borderColor: "#DC2626",
                        color: "#DC2626",
                        fontWeight: 600,
                        "&:hover": {
                          backgroundColor: "#FEE2E2",
                          borderColor: "#B91C1C",
                        },
                      }}>
                        <DeleteIcon/>
                      </Button>
                    </ActionsWrapper>
                  </TableCell>
                </TableRow>
              ))
            }
          </TableBody>
        </Table>
      </TableContainer>
            <ViewCard open={viewOpen} close={() => setViewOpen(false)} title={selectedCard?.heading} desc={selectedCard?.desc} />
            <CreateCard open={addOpen} onClose={() => setAddOpen(false)} onAdd={handleAdd}/> 
            <EditCard open={editOpen} onClose={() => setEditOpen(false)} card={selectedCard} onSave={handleEditCard} /> 
            <DeleteCard open={deleteOpen} onClose={() => setDeleteOpen(false) } onDelete={()=>handleDelete(selectedCard)} />
    </DestinationCardWrapper>
  )
}

  
//================style======================
const DestinationCardWrapper = styled(Box)`


  
`
const ActionsWrapper = styled(Box)`
  display: flex;
  align-items: center;
  justify-content: center;
  Button{
    margin-right: 10px;
  }
`
const TextWrapper = styled(Box)`
  flex: 1;
    h3{
        font-family: "Cormorant Garamond", serif;
        font-style: normal;
        font-weight: Bold;
        font-size: 20px;
        line-height: 27px;
        text-align: center;
        color: #212121;
        margin-top: 23px;
        margin-bottom: 8px; 
    }
    p{
        font-family: "Kumbh Sans", sans-serif;
        font-style: normal;
        font-weight: 400;
        font-size: 14px;
        line-height: 22px;
        margin-top: 0;
        text-align: center;
        margin-bottom: 35px;
        color: #565555;
    }

`