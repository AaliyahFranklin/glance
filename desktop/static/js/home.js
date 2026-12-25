function changeTheme(){
 const sidebar = document.querySelector(".sidebar");
 const toggleBtn = document.querySelector("#theme-toggle");

 toggleBtn.addEventListener("click", () => {
    const currentTheme = sidebar.getAttribute("data-theme");
    if(currentTheme == 'light'){
      sidebar.setAttribute("data-theme",'dark')
      toggleBtn.setAttribute("style", "color: white")
    }
    else{
      sidebar.setAttribute("data-theme", 'light');
      toggleBtn.setAttribute("style", "color: black")
    }
 });
}

changeTheme();