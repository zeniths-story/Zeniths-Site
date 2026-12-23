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
}
loadSiteData()