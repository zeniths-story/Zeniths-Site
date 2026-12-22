async function loadSiteData(){
    const load = await fetch("crew.json");
    var siteData = await load.json();
    
    var adj = siteData.adj;
    var obsession = siteData.obsession
    function getText(){
        var ADJSpan = document.getElementById("adj");
        ADJSpan.innerHTML = adj[Math.floor(Math.random() * adj.length)];
        var obsessSpan = document.getElementById("obsession");
        obsessSpan.innerHTML = obsession[Math.floor(Math.random() * obsession.length)]
    }
    getText();

    var headmateList = siteData.headmates;

function hmSpotlight(index){
    var hmName = document.getElementById("hmName");
    var hmPrn = document.getElementById("hmPrn");
    var hmMisc = document.getElementById("hmMisc");
    var hmPic = document.getElementById("hmPic");
    var headmate = headmateList[index];
    
    hmPic.innerHTML = headmate.pictures[0];
    hmName.innerHTML = headmate.nname;
    hmPrn.innerHTML = headmate.pronouns;
    hmMisc.innerHTML = headmate.misc;
}

function getRandHM(){
    var randHM = Math.floor(Math.random() * headmateList.length);
    while(randHM == 0 || !(headmateList[randHM].dormant == false)){
        randHM = Math.floor(Math.random() * headmateList.length);
    }
    hmSpotlight(randHM);
}
getRandHM();

const load2 = await fetch("blog.json"); 
var blog = await load2.json();
var blogPosts = blog.blogPosts;


function addPost(index) {
    var postDiv = document.createElement("div");
    var blogWall = document.getElementById("posts");
    
        postDiv.innerHTML = `
        <div class="postTop"> 
        <h3>${blogPosts[index].title}</h3>
        <p class="postDate">${blogPosts[index].date}</p> 
        </div>
        <p class="bodyText">${blogPosts[index].body}</p>
        `;
         
    postDiv.classList.add("postDes");
    blogWall.appendChild(postDiv);
}

for(i=0; i< (blogPosts.length); i++){
    var currpost = ((blogPosts.length - 1) - i);
        addPost(currpost);
}

// get # of posts
// load #
//load #-i

}
loadSiteData()