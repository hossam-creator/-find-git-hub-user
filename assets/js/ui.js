
export function showData (user){

const card = document.querySelector(".container");
card.innerHTML = `
 <img src="${user.avatar_url}" alt="">
      <h2>${user.name}</h2>  
      <p>${user.bio}</p>
      <p>${user.location}</p>
      <p>${user.repos_url}</p>
   <p>Followers: ${user.followers}</p>

<p>Following: ${user.following}</p>

<p>Company: ${user.company}</p>

<p>Blog: ${user.blog}</p>

<p>Account Created: ${user.created_at}</p>

<a href="${user.html_url}" target="_blank">Visit Profile</a>
`

}