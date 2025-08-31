    

document.querySelectorAll(".nav-links a").forEach(a => {
  a.addEventListener("click", function (event) {
    document.querySelectorAll(".nav-links a").forEach(link => {
      link.classList.remove("active");
    });
    this.classList.add("active");
  });
});

    
    
    const Route = (event) => {
    event = event || window.event;
    event.preventDefault();
    window.history.pushState({}, "", event.target.href);

    handleLocation();
};

const urlRoutes = {
    404:{

        template: "/pages/404.html",
        title : "404",
        description: "page not found"
    }, 
    "/" : {   
        template: "../pages/home.html",
        title : "home",
        description: "home page"
    }, 

    "/about" : 
    {   
        template: "../pages/about.html",
        title : "about",
        description: "about page"
    }, 
    "/contact":
    {   
        template: "../pages/contact.html",
        title : "contact",
        description: "contact page"
    }

}

const handleLocation = async () => {
    const path = window.location.pathname;

    const route = urlRoutes[path] || urlRoutes[404];

    const html = await fetch(route.template).then(
        (data) => data.text()
    );
      document.getElementById("main").innerHTML = html;
      document.title = route.title;

};

window.onpopstate = handleLocation;
window.route = Route;
handleLocation(); // Initial load



