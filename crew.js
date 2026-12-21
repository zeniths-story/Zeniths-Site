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

    function sethmCont(index){
   
        var name = document.getElementById("name");
        var pronouns = document.getElementById("pronouns");
        var role = document.getElementById("role");
        var firstNoted = document.getElementById("firstNoted");
        var gender = document.getElementById("gender");
        var age = document.getElementById("age");
        var quote = document.getElementById("quote");
        var species = document.getElementById("species");
        var origin = document.getElementById("origin");
        var misc = document.getElementById("misc");
        var links = document.getElementById("links");
        var pict = document.getElementById("pictures");
   
        name.innerHTML = headmateList[index].name;
        pronouns.innerHTML = headmateList[index].pronouns;
        role.innerHTML = headmateList[index].role;
        firstNoted.innerHTML = headmateList[index].firstNoted;
        gender.innerHTML = headmateList[index].gender;
        age.innerHTML = headmateList[index].age;
        quote.innerHTML = headmateList[index].quote;
        species.innerHTML = headmateList[index].species;
        origin.innerHTML = headmateList[index].origin;
        misc.innerHTML = headmateList[index].misc;
        links.innerHTML = headmateList[index].links;
        pict.innerHTML = headmateList[index].pictures;
    };
    sethmCont(0);

     function addToList(index){
        var list = document.getElementById("list");
        var newDiv = document.createElement("div");
        newDiv.innerHTML= `<p>${headmateList[index].nname}</p>`;

        newDiv.addEventListener("click", function(){
            sethmCont(index);
        });
        list.appendChild(newDiv);
    };

    for(let i=0; i < headmateList.length; i++){
        if(!(headmateList[i].dormant)){
            addToList(i);
        }
    }

}
loadSiteData()