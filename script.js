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
        var HMTot = 0;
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
var blog = document.getElementById("blog");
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
getOpen(blog);
//getOpen(contact);

var blogPosts =[
    {
        title: `First day of Junior Year`,
        date: `Aug. 12, 2026`,
        body: ` 
            Dispite being a half day, today was very interesting. 
            It started off pretty normal, my sister of course being late to the car 
            (I'm driving us this year). <br/>
            When we arrived at school there was only five minutes left 
            until the tardy bell rang and we still needed to get our 
            updated schedules and put our stuff in our locker. <br/>
            Unlike every other school schedule we'll have over the 
            course of this next school season, we had homeroom first.
            I of course made it to homeroom on time before we went to chapel. 
            During chapel the principal just went on and on, 
            but eventually we were let out to our first period, 
            which for me was Spanish 2. <br/> When everyone had sat down 
            and we were going to start, it was halfway through our 
            already short period. We went through the syllabus but didn't have any time to 
            start the syllabus homework. Next was weightlifting. Pretty uneventful, 
            we just went through the syllabus. Same with Portfolio. 
            When going to forensics someone called my name and when I 
            turned to look, someone was staring right at me probably trying to 
            talk to me, I was just trying to get to class so I said, "Later!" 
            If I was supposed to recognize them, I didn't, sorry. <br/>
            In forensics, after going through the syllabus we did several stations to introduce us to 
            different concepts we'd be working with. <br/> In US history we pretended 
            to be people in the future who didn't know anything about the USA and had to infer
            things based off a penny. <br/> In theology we were told thart we're having a quiz on monday. Fun -_-<br/>
            In English and PreCalc we just went over the syllabus. <br/>
            Now I'm back home and working on this site. 
            The Projects tab mostly works, but has a weird glitch with the art and 
            ArtFight tags even though their ids are "art" and "af" respectfully.
            `,
    },
    {
        title: `2nd Day of Junior Year`,
        date: `Aug. 13, 2026`,
        body: `
            Suprisingly, there's still no math homework, 
            or much homework in general, just theology.<br/>
            really dissocitive today for some reason. Emo Sib left with Mom to the MCR/PTV
            concert... I wanted to go but instead she took one of their other friends. 
            Totally not jealous... (╥˰╥") <br/>
            Still no clue whats going on with the project tags.
            `,
    },
    {
        title: `Word Count`,
        date: `Aug. 20, 2026`,
        body: `
            After school today I had to pick my sib up from volleyball, 
            but I had to wait for two hours. in those two hours, 
            I continued writing a fanfic i had been working on. 
            Around the beginning I glanced at the number of words it had, it only had two chapters, 
            and chapter one was pretty short, yet somehow it almost had the amount of 
            words my original story currently has
            (granted, the original story has a full ~11 page chapter one 
            and the beginning of chapter two). It probably has more now. O.O
        `,
    },
    {
        title: `BlogTop`,
        date: `Aug. ??, 2026`,
        body: `
            Zenith's IRL Stories
        `,
    },
]

/*
    {
        title: `title`,
        date: `Aug. ??, 2026`,
        body: `
            start
        `,
    },
    */

function addPost(index) {
    var postDiv = document.createElement("div");
    var blogWall = document.getElementById("posts");

    if (blogPosts[index].title == "BlogTop"){
          var BlogId = "BlogTop";

          postDiv.innerHTML = `${blogPosts[index].body}`;
          postDiv.id = BlogId;

    } else {
        //*
        postDiv.innerHTML = `
        <div class="postTop"> 
        <h3>${blogPosts[index].title}</h3>
        <p class="postDate">${blogPosts[index].date}</p> 
        </div>
        <p class="bodyText">${blogPosts[index].body}</p>
        `;
        //*/
    }
         
    postDiv.classList.add("postDes");
    blogWall.appendChild(postDiv);
}

for(i=0; i< (blogPosts.length); i++){
        addPost(i);
}
blogClick()

function blogClick(){
    //console.log("click")
    var blogTop = document.getElementById("BlogTop");
    blogTop.scrollIntoView();
}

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
