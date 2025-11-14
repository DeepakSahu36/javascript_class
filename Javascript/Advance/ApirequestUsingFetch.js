// GET

fetch("https://jsonplaceholder.typicode.com/posts/1"  )
  .then(response => response.json())
  .then(data => console.log("✅ Data fetched:", data))
  .catch(error => console.error("❌ Error:", error));


//POST

fetch("https://jsonplaceholder.typicode.com/posts", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    title: "My New Post",
    body: "Learning fetch() is easy!",
    userId: 1
  })
})
  .then(response => response.json())
  .then(data => console.log("✅ Data created:", data))
  .catch(error => console.error("❌ Error:", error));


  //PUT

  fetch("https://jsonplaceholder.typicode.com/posts/1", {
  method: "PUT",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    id: 1,
    title: "Updated Post Title",
    body: "This post has been updated using fetch().",
    userId: 1
  })
})
  .then(response => response.json())
  .then(data => console.log("✅ Data updated:", data))
  .catch(error => console.error("❌ Error:", error));


  //DELETE

  fetch("https://jsonplaceholder.typicode.com/posts/1", {
  method: "DELETE"
})
  .then(response => {
   
    if (response.ok) {
       console.log(response)
      console.log("✅ Data deleted successfully!");
    } else {
      console.log("❌ Failed to delete, status:", response.status);
    }
  })
  .catch(error => console.error("❌ Error:", error));
