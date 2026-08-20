import { Box, Button, styled, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { createBlog, deleteBlog, getAllBlogs, updateBlog } from '../apis/blogCards'
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ViewBlog from '../component/Editors/BlogEditor/ViewBlog';
import CreateBlog from '../component/Editors/BlogEditor/CreateBlog';
import EditBlog from '../component/Editors/BlogEditor/EditBlog';
import DeleteBlog from '../component/Editors/BlogEditor/DeleteBlog';
import { useSnackbar } from '../component/Alearts/SnackbarContext';
import { useNavigate } from 'react-router-dom';

export default function BlogPage() {
    const {showSnackbar} = useSnackbar()
    const navigate = useNavigate()
    const [blogList, setBlogList] = useState([])
    const fetchBlog = async () => {
        try {
            const res = await getAllBlogs();
            console.log(res.data.blogs)
            setBlogList(res.data.blogs)
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        fetchBlog()
    },[])
    const formatDate = (dateString) => {
        const date = new Date(dateString)
        const day = date.getDate();
        const month = date.toLocaleString("en-US", { month: "short" });
        const year = date.getFullYear();

        return `${day} ${month}, ${year}`;
    }

    // actions ========================================
    // 1. add blog=====================================
    const [addOpen, setAddOpen] = useState(false);
    const handleAdd = async (blogData) => {
        try {
            const formData = new FormData();
            formData.append("title",blogData.title)
            formData.append("description", blogData.description)
            formData.append("blogImage", blogData.blogImage)       
            await createBlog(formData)
            fetchBlog()
            setAddOpen(false)
            showSnackbar("Blog has been created")
            navigate("/admin/blogs")     
        } catch (error) {
            console.log(error)
        }
    }
    // 2. view blog===============
    const [selectedBlog, setSelectedBlog] = useState(null)
    const [viewOpen, setViewOpen] = useState(false)
    const handleView = (blogCard) => {
        setViewOpen(true)
        setSelectedBlog(blogCard)
    }
    // 3. edit blog ================
    const [editOpen, setEditOpen] = useState(false);
    const handleSave = async (updatedBlog) => {
        try {
            const formData = new FormData();
            formData.append("title",updatedBlog.title)
            formData.append("description", updatedBlog.description)
            if(updatedBlog.blogImage){
                formData.append("blogImage",updatedBlog.blogImage);
            }
            await updateBlog(updatedBlog._id, formData);
            fetchBlog();
            setEditOpen(false)
            showSnackbar("Blog Updated");
            
        } catch (error) {
            console.log(error)
        }
    }
    // 4 delete blog===================
    const [deleteOpen, setDeleteOpen] = useState(false);
    const handleDelete = async(blog) => {
        try {
            await deleteBlog(blog._id)
            await fetchBlog()
            setDeleteOpen(false)
            showSnackbar("Blog Deleted", "error")

        } catch (error) {
            console.log(error)
        }
    }
  return (
    <BlogWrapper>
        <Button variant='contained' onClick={() => {setAddOpen(true)}} >Add Blog</Button>
        <TableContainer sx={{marginTop:"20px"}}>
            <Table>
                <TableHead className='table-head'sx={{
                    bgcolor:"#1866ee!important",
                    "& .MuiTableCell-root": {
              color: "#fff",
              fontWeight: 400,
              fontSize:15
            },}}>
                    <TableRow>
                        <TableCell align='center' >SE. NO</TableCell>
                        <TableCell align='center' >IMAGE</TableCell>
                        <TableCell align='center' >TITLE</TableCell>
                        <TableCell align='center' >DATE</TableCell>
                        <TableCell align='center' >ACTIONS</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {
                        blogList.map((item, index) => (
                            <TableRow sx={{
                  bgcolor: (index) %2 ==0 ?"#ffffff" : "#F5F5F5"
                }} >
                                <TableCell align='center' > {index+1} </TableCell>
                                <TableCell align='center'> <ImageWrapper><img src={`http://localhost:5000/uploads/destCards/${item.blogImage}`} alt="" srcset="" /></ImageWrapper> </TableCell>
                                <TableCell align='center'><TextWrapper><h3>{item.title}</h3></TextWrapper></TableCell>
                                <TableCell align='center'>
                                    
                                        <Box
                                            sx={{
                                            display: "inline-flex",
                                            alignItems: "center",
                                            px: 2,
                                            py: 0.7,
                                            borderRadius: "8px",
                                            backgroundColor: "#EFF6FF", // halka blue
                                            border: "1px solid #2563EB", // deep blue border
                                            color: "#2563EB", // blue text
                                            fontSize: "0.85rem",
                                            fontWeight: 600,
                                            }}
                                        >
                                            {formatDate(item.createdAt)}
                                        </Box>

                                </TableCell>
                                <TableCell align='center'>
                                    <ActionsWrapper>
                                            <Button  variant='outlined'  sx= {{borderColor: "#2563EB",
                                                    color: "#2563EB",
                                                    fontWeight: 600,
                                                    "&:hover": {
                                                    backgroundColor: "#DBEAFE",
                                                    borderColor: "#1D4ED8",
                                                    },
                                                }} onClick={() => handleView(item)}>
                                                <RemoveRedEyeIcon/>
                                            </Button>
                                            <Button variant='outlined' 
                                            onClick={() => {setEditOpen(true);setSelectedBlog(item)}}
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
                                            <Button variant='outlined' onClick={() => {setDeleteOpen(true);setSelectedBlog(item)}}  sx={{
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
        <CreateBlog open={addOpen} onClose={() => setAddOpen(false)} onAdd={handleAdd}  />
        <ViewBlog open={viewOpen} onClose={() => setViewOpen(false)} selectedBlog={selectedBlog} />
        <EditBlog open={editOpen} onClose={() => setEditOpen(false)} selectedBlog={selectedBlog} onSave={handleSave} />
        <DeleteBlog open={deleteOpen} onClose={() => setDeleteOpen(false)} onDelete={() => {handleDelete(selectedBlog)}} />

    </BlogWrapper>
  )
}

const BlogWrapper = styled(Box)`
    
`
const ImageWrapper = styled(Box)`
    img{
        height: 60px;
        width: 60px;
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
`
const ActionsWrapper = styled(Box)`
  display: flex;
  align-items: center;
  justify-content: center;
  Button{
    margin-right: 10px;
  }
`