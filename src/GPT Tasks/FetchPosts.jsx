import axios from 'axios';
import React, { useEffect, useState } from 'react'

function FetchPosts() {

    const [posts, setPosts] = useState([]);
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");

    useEffect(() => {
        axios.get("http://localhost:3000/posts")
        .then((res) => setPosts(res.data))
        .catch((err) => console.log(err))
    },[]);

    function handleAdd(){
        axios.post("http://localhost:3000/posts", {title, body})
        .then((res) => setPosts([...posts, res.data]))
        .catch((err) => console.log(err))
    }

    function handleDelete(id){
        axios.delete(`http://localhost:3000/posts/${id}`)
        .then(() => setPosts(posts.filter((p) => p.id !== id)))
        .catch((err) => console.log(err))
    }

  return (
    <div>
        <h1 style={{marginLeft: "50%", marginBottom: "80px"}}>Blog Posts</h1>
        <h3>Create a blog here..</h3>
        <input type="text"
        placeholder='Enter Title'
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        />
        <br /><br />
        <input type="text"
        placeholder='Enter Body'
        value={body}
        onChange={(e) => setBody(e.target.value)}
        />
        <br /><br />
        <button onClick={handleAdd}>Add Post</button>

        <ul>
            {posts.map((post) => (
                <li key={post.id}>
                    <strong>{post.title}</strong> - {post.body} 
                
                <button onClick={() => handleDelete(post.id)}>Delete</button>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default FetchPosts