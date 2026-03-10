import { getUser } from "./api.js";
import { showData } from "./ui.js";


const  searchInput = document.querySelector("#search")
const searchBtn = document.querySelector("#searchBtn")
const container = document.querySelector(".container")



async function searchUser(){
        const username = searchInput.value;
        container.innerHTML= "loading...";
        const user = await getUser(username)
        showData(user);
    }



searchBtn.addEventListener("click", searchUser);

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchUser();
  }
});

