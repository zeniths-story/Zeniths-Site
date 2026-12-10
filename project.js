function getTag(element){
        element.addEventListener("click", function() { 
            if(element.classList.contains("tagsel")){
                element.classList.remove("tagsel");
                getProjs();
           } else {
                element.classList.add("tagsel");
                getProjs();
            };
        });
};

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

var projects = [
    {
        projname:"Our Website",
        projpic:`<img src="proj/zen-sitenew.png">`,
        otherpics: [
            `<img src="proj/zen-site2.png">`,
            `<img src="proj/zen-site3.png">`,
            `<img src="proj/zen-site4.png">`,
            `<img src="proj/zen-site5.png">`,
        ],
        desc: `Our homebase where we can put info on our plurality, 
            past and current projects, and give an easy intro to others about us.`,
        projtags:"current, 2026, HC, tech",
        num: 0,
    },
    {
        projname:"NovaOS",
        projpic:`<img src="proj/novaos.png">`,
        otherpics: [],
        desc: "A simple, small space-themed WebOS made for HackClub.",
        projtags:"current, 2026, HC, tech",
        num: 1,
    },
    {
        projname:"Archie Enjoying a Drink",
        projpic:`<img src="ArtFight/archie.png">`,
        otherpics: [],
        desc: "An Artfight attack towards @Aim's Archie",
        projtags:"2026, art, af",
        num: 2,
    },
    {
        projname:"FallingStarStruck",
        projpic:`<img src="ArtFight/fallingStarStruck.png">`,
        otherpics: [],
        desc: "An ArtFight attack towards @Tigertearz' Stardawg (currently hidden)",
        projtags:"2026, art, af",
        num: 3,
    },
    {
        projname:"Sleepy Boi",
        projpic:`<img src="ArtFight/SleepyBoi.png">`,
        otherpics: [],
        desc: "An ArtFight attack towards @hauntober's ambrose",
        projtags:"2026, art, af",
        num: 4,
    },
    {
        projname:"Vexia",
        projpic:`<img src="ArtFight/vexia.png">`,
        otherpics: [],
        desc: "An ArtFight attack towards @Crowsnest22's Vexia",
        projtags:"2026, art, af",
        num: 5,
    },
    {
        projname:"Young Dominy",
        projpic:`<img src="ArtFight/youngDominy.png">`,
        otherpics: [],
        desc: "Our first ArtFight attack! Character is our bestie @Nameless_Vessel's Dominy Ström ",
        projtags:"2026, art, af",
        num: 6,
    },
    {
        projname:"Hades' Mask",
        projpic:`<img src="crafts/hades-maskFront.jpeg">`,
        otherpics: [`<img src="crafts/hades-maskSide.jpeg">`],
        desc: `An animal mask 
           <span class="spoiler">(don't call them "therian masks" 
           non-therians can wear them too >:[)</span>
           we made that looks somewhat like Hades. `,
        projtags:"2026, art, crafts",
        num: 7,
    },
    {
        projname:"Evi Doodle",
        projpic:`<img src="Tommy's Doodles/evi-td.jpeg">`,
        otherpics: [],
        desc: "A doodle of Evi by Tommy",
        projtags:"2026, art, doodles, td",
        num: 8,
    },
    {
        projname:"Wolfe Doodle",
        projpic:`<img src="Tommy's Doodles/evyn-td.jpeg">`,
        otherpics: [],
        desc: "A doodle of wolfe by Tommy",
        projtags:"2026, art, doodles, td",
        num: 9,
    },
    {
        projname:"Silveny & Az Doodle",
        projpic:`<img src="Tommy's Doodles/silAz-td.jpeg">`,
        otherpics: [],
        desc: "Az holding Silveny, drawn by Tommy",
        projtags:"2026, art, doodles, td",
        num: 10,
    },
    {
        projname:"Theo Doodle",
        projpic:`<img src="Tommy's Doodles/theo-td.jpeg">`,
        otherpics: [],
        desc: "A doodle of Theo by Tommy",
        projtags:"2026, art, doodles, td",
        num: 11,
    },
    {
        projname:"Tommy Doodle",
        projpic:`<img src="Tommy's Doodles/tommy-td.jpeg">`,
        otherpics: [],
        desc: "Tommy laughing, by Tommy",
        projtags:"2026, art, doodle, td",
        num: 12,
    },
    {
        projname:"Tommy's 1st Doodle",
        projpic:`<img src="Tommy's Doodles/tommy2-td.jpeg">`,
        otherpics: [],
        desc: "Tommy starting to draw, finding his style.",
        projtags:"2026, art, doodles, td",
        num: 13,
    },
    {
        projname:"Ves Doodle",
        projpic:`<img src="Tommy's Doodles/ves-td.jpeg">`,
        otherpics: [],
        desc: "Ves being night moody self, by Tommy",
        projtags:"2026, art, doodles, td",
        num: 14,
    },
    {
        projname:"2nd Ves Doodle",
        projpic:`<img src="Tommy's Doodles/ves2-td.jpeg">`,
        otherpics: [],
        desc: "Wing practice, by Tommy",
        projtags:"2026, art, doodles, td",
        num: 15,
    },
    {
        projname:"Cheerleaders",
        projpic:`<img src="doodles/luTina-fl.jpeg">`,
        otherpics: [],
        desc: "Lumi and Tina cheerleading. What for? Who knows. Drawn by Fletch",
        projtags:"2026, art, doodles",
        num: 16,
    },
    {
        projname:"Duos - Lumi & Rowan",
        projpic:`<img src="digital art/rowanlumi.jpg">`,
        otherpics: [],
        desc: "They're basically father & child",
        projtags:"2026, art",
        num: 17,
    },
    {
        projname:"Duos - Evi & Kai",
        projpic:`<img src="digital art/evikai.jpg">`,
        otherpics: [],
        desc: "Drawn back when Evi still liked the Human-eque form",
        projtags:"2026, art",
        num: 18,
    },

]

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
            if(projects[i].projtags.includes(tagName)){
                addToShow(i);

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

function addToShow(index){
    var sc = document.getElementById("showcase");
    var divTotal = document.createElement("div");

    divTotal.innerHTML = `
    <p>${projects[index].projname}</p>
     ${projects[index].projpic}
     <br/>`

    divTotal.classList.add("showpic");
    divTotal.id = projects[index].num;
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

    var AllPics = [projects[index].projpic,];
    var CurrPic = 0;

    if(projects[index].otherpics.length >= 1){
        for(i=0; i< projects[index].otherpics.length; i++){
             AllPics.push(projects[index].otherpics[i])
         }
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

     splTitle.innerHTML = projects[index].projname;
     splDesc.innerHTML = projects[index].desc;

     splClose.addEventListener("click", function(){
         spotlight.style.display = "none";
    })
    spotlight.style.display = "flex";
}