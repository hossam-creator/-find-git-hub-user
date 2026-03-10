

export  async function getUser (username){
const res = await fetch(`https://api.github.com/users/${username}`)

     if (!res.ok){
        throw new Error ("user not found");
     } 
     const data = await res.json();
  return data;
}