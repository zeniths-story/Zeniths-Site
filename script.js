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
     
    function getHMTot(){
        var HMTot = -1;
        for (let i = 0; i < headmateList.length; i++) {
            if (headmateList[i].dormant == false){
                HMTot++
            }
        }

    var totSpan = document.getElementById("hmTot");
    totSpan.innerHTML = (HMTot);
}
getHMTot()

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

const load2 = await fetch("projects.json");
var proj = await load2.json();
var projects = proj.projects;

function putCurrent(){
    for(i=0; i< projects.length; i++){
        for (let p = 0; p < projects[i].projTags.length; p++) {
           
            if(projects[i].projTags[p] == "current"){
                var scroll = document.getElementById("scroll");
                var addProj = document.createElement("div");

                addProj.classList.add("proj");
                addProj.innerHTML = `
                ${projects[i].thumbnail}
                <p>${projects[i].projName}</p>`;

                scroll.appendChild(addProj);
            }
        }
    }
}

putCurrent();
putCurrent();

}
loadSiteData()

var about = document.getElementById("Abt");
var contact = document.getElementById("contact");

var currTab = about;

function openTab(element) {
    var tab = document.getElementById(element.id + "Tab");
    element.style.display = "flex";
    tab.classList.add("select");
    currTab = element;
    
}

function closeTab (element) {
    var tab = document.getElementById(element.id + "Tab");
    element.style.display = "none";
    tab.classList.remove("select");
}

function getOpen(element){
    var tab = document.getElementById(element.id + "Tab");
    tab.addEventListener("click", function() { 
       closeTab(currTab);
        openTab(element);
    });
}

getOpen(about);
//getOpen(contact);

/*function checkUser(){
    var devEnd = document.getElementById("devEnd");
    var popup = document.getElementById("devEndCheck");
    var pass = document.getElementById("typedPass")

    devEnd.addEventListener("click", function() {
        popup.style.display = "flex";
        getPass(pass)
       
    })
}

checkUser()

function getPass(pw){  
    console.log("success");
        
    console.log(pw);
        
    if (pw === "test"){      
        console.log("success");
    }
}
*/
