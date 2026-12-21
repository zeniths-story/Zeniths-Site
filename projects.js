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
}
loadSiteData();

async function loadProjects(){
    const load = await fetch("projects.json");
    var json = await load.json();

    var projects = json.projects;
    

    function getTag(element){
        element.addEventListener("click", function() { 
            if(element.classList.contains("tagsel")){
                element.classList.remove("tagsel");
                getProjs();
            } else {
                element.classList.add("tagsel");
                getProjs();
            } 
        })
    }


var current = document.getElementById("current");
var y2026 = document.getElementById("2026");
/*var y2025 = document.getElementById("2025");
var y2024 = document.getElementById("2024");*/
var art = document.getElementById("art");
var af = document.getElementById("af");
var tech = document.getElementById("tech");
var HC = document.getElementById("HC");
var doodles = document.getElementById("doodles");
var td = document.getElementById("td");
var crafts = document.getElementById("crafts");
getTag(current);
getTag(y2026);
/*getTag(y2025);
getTag(y2024);*/
getTag(art);
getTag(af);
getTag(tech);
getTag(HC);
getTag(doodles);
getTag(td);
getTag(crafts)

var seltags = document.getElementsByClassName("tagsel");

function getProjs() {
    if (seltags.length >= 1) { //if tags are selected display only those 
         deleteAllProj();
         addTaggedProjs();
    } else { //no tags are selected, display everything 
         deleteAllProj();
         addAllProjs();
    }
}

function deleteAllProj(){  //remove everything
    var currProjs = document.getElementsByClassName("showpic");//stuff that is showing
    var currProjsLeng = currProjs.length; //turn it solid

    for(let i=0; i < currProjsLeng; i++){
        currProjs[0].remove();//actually take it off
    }
}

function addTaggedProjs(){ // *works*
    for(let i=0; i < seltags.length; i++){ //for if there is multiple tags selected
        var tagName = seltags[i].id;

        for(let i=0; i<projects.length; i++){
            for (let t = 0; t < projects[i].projTags.length; t++) {
                if(projects[i].projTags[t] == tagName){
                addToShow(i);

            }
                
            }
        }
    }
}

function addAllProjs(){
    for(let i=0; i< projects.length; i++){
        addToShow(i);  //make visible
    }

}

function clickAdd(){
    if(document.getElementsByClassName("showpic").length < 1){
        for(let i=0; i< projects.length; i++){
            addToShow(i);  //make visible
        }
    }
}
clickAdd();


function addToShow(index){
    var sc = document.getElementById("showcase");
    var divTotal = document.createElement("div");

    divTotal.innerHTML = `
    <p>${projects[index].projName}</p>
     ${projects[index].thumbnail}
     <br/>`

    divTotal.classList.add("showpic");
    divTotal.id = projects[index].id;
    sc.appendChild(divTotal);

    divTotal.addEventListener("click", function(){
        spotlight(index);
    });
          
}

function spotlight(index) {
    var spotlight = document.getElementById("spotlight");
    var splTitle = document.getElementById("splTitle");
    var splDesc = document.getElementById("splDesc");
    var splPics = document.getElementById("splPics");
    var splClose = document.getElementById("splClose");
    var Larrow = document.getElementById("splLarrow");
    var Rarrow = document.getElementById("splRarrow");

    var AllPics = [projects[index].thumbnail,];
    var CurrPic = 0;

    if(projects[index].otherPics.length >= 1){
        for(i=0; i< projects[index].otherPics.length; i++){
             AllPics.push(projects[index].otherPics[i])
         }
          Larrow.style.display = "flex";
          Rarrow.style.display = "flex";
          splPics.innerHTML =  AllPics[CurrPic];
    } else {
        Larrow.style.display = "none";
        Rarrow.style.display = "none";
        splPics.innerHTML =  AllPics[CurrPic];
    }

    Rarrow.addEventListener("click", function(){
            CurrPic++
            splPics.innerHTML =  AllPics[CurrPic];
    })

    Larrow.addEventListener("click", function(){
            CurrPic--
            splPics.innerHTML =  AllPics[CurrPic];
    })

     splTitle.innerHTML = projects[index].projName;
     splDesc.innerHTML = projects[index].desc;

     splClose.addEventListener("click", function(){
         spotlight.style.display = "none";
    })
    spotlight.style.display = "flex";
}
}
loadProjects();