let runSim = false;
let auto = false;

function setup() {
    temp=0;
    microPlastic=0;
    plastic=0;
    oil=0;
    pollutionSpeed=1;
    pollutionSpeedMulti=1;
    microPlasticEffect=1;
    oilEffect=1;
    timer=0;
    timerReq=1;
    simSpeed=10;

    organismAmount=[[500,5000],[100,1000],[20,200],[50,500]];
    resourceAmount=[10000,5000];
    function totalResources(){
        return organismAmount[0][1]+organismAmount[1][1]+organismAmount[2][1]+organismAmount[3][1]+resourceAmount[0]+resourceAmount[1];
    }
    function highestResource(){
        return Math.max(organismAmount[0][1],organismAmount[1][1],organismAmount[2][1],organismAmount[3][1],resourceAmount[0],resourceAmount[1])
    }

    function consumeResources(){
        organismAmount[0][1]+=simSpeed*Math.min(organismAmount[0][0]/20,resourceAmount[0]/200)*1/Math.pow(microPlasticEffect,0.5);
        resourceAmount[0]-=simSpeed*Math.min(organismAmount[0][0]/20,resourceAmount[0]/200)*1/Math.pow(microPlasticEffect,0.5);
        organismAmount[1][1]+=simSpeed*Math.min(organismAmount[1][0]/25,organismAmount[0][1]/250)*1/Math.pow(microPlasticEffect,0.5);
        organismAmount[0][1]-=simSpeed*Math.min(organismAmount[1][0]/25,organismAmount[0][1]/250)*1/Math.pow(microPlasticEffect,0.5);
        organismAmount[2][1]+=simSpeed*Math.min(organismAmount[2][0]/30,organismAmount[1][1]/300)*1/Math.pow(microPlasticEffect,0.5);
        organismAmount[1][1]-=simSpeed*Math.min(organismAmount[2][0]/30,organismAmount[1][1]/300)*1/Math.pow(microPlasticEffect,0.5);
        organismAmount[3][1]+=simSpeed*Math.min(organismAmount[3][0]/20,resourceAmount[1]/600)*1/Math.pow(microPlasticEffect,0.5);
        resourceAmount[1]-=simSpeed*Math.min(organismAmount[3][0]/20,resourceAmount[1]/600)*1/Math.pow(microPlasticEffect,0.5);
    };

    function resourceBalancing(){
        for(var i=0;i<4;i++){
            resourceAmount[0]+=simSpeed*organismAmount[i][1]/800;
            organismAmount[i][1]-=simSpeed*organismAmount[i][1]/800;
            resourceAmount[1]+=simSpeed*organismAmount[i][1]/4000*microPlasticEffect*oilEffect;
            organismAmount[i][0]-=simSpeed*organismAmount[i][0]/4000*microPlasticEffect*oilEffect;
            organismAmount[i][1]-=simSpeed*organismAmount[i][1]/4000*microPlasticEffect*oilEffect;
        };
    };
    function organismBalancing(){
        for(var i=0;i<4;i++){
            organismAmount[i][0]=simSpeed*0.01*(organismAmount[i][0]*(100/simSpeed-1)+organismAmount[i][1]/10);
        };
    };

    function mouseInRange(x1,y1,x2,y2){
        return (mouseX/min(window.innerWidth/1350,window.innerHeight/800)<x2&&mouseX/min(window.innerWidth/1350,window.innerHeight/800)>x1&&mouseY/min(window.innerWidth/1350,window.innerHeight/800)<y2&&mouseY/min(window.innerWidth/1350,window.innerHeight/800)>y1)
    };

    mouseReleased = function(){
        if(timer<=0){
            if (mouseInRange(1100,100,1300,250)){
                microPlastic-=Math.min(2,microPlastic);
                timer=40;
                timerReq=40;
            };
            if (mouseInRange(1100,300,1300,450)){
                oil-=oil/(oil+1)/2;
                timer=60;
                timerReq=60;
            };
            if (mouseInRange(1100,500,1300,650)){
                pollutionSpeed*=0.99;
                pollutionSpeedMulti*=0.9;
                timer=100;
                timerReq=100;
            };
        };
    };

    function displayTimerBar(){
        stroke(255,0,0);
        strokeWeight(10);
        line(1325,100,1325,650);
        stroke(0,255,0);
        line(1325,650,1325,100+550*timer/timerReq);
    };
    function displayButtons(){
        textSize(15);
        textAlign("center");
        strokeWeight(5);
        fill(0,0,0);
        stroke(0,255,0);
        rect(1100,100,200,150);
        noStroke();
        fill(255,255,255);
        text("Remove Microplastics",1200,175);
        strokeWeight(5);
        fill(0,0,0);
        stroke(0,255,0);
        rect(1100,300,200,150);
        noStroke();
        fill(255,255,255);
        text("Remove Oil",1200,375);
        strokeWeight(5);
        fill(0,0,0);
        stroke(0,255,0);
        rect(1100,500,200,150);
        noStroke();
        fill(255,255,255);
        text("Reduce Pollution",1200,575);
    }

    function displayResources(){
        noStroke();
        textAlign("center");
        textSize(40);
        fill(255,255,255);
        text("Organic Matter",275,100);
        text("Non-organic Matter",775,100);
        fill(0,200,0);
        rect(100,500-300*organismAmount[0][1]/highestResource(),50,300*organismAmount[0][1]/highestResource());
        fill(50,50,255);
        rect(200,500-300*organismAmount[1][1]/highestResource(),50,300*organismAmount[1][1]/highestResource());
        fill(220,0,0);
        rect(300,500-300*organismAmount[2][1]/highestResource(),50,300*organismAmount[2][1]/highestResource());
        fill(120,120,120);
        rect(400,500-300*organismAmount[3][1]/highestResource(),50,300*organismAmount[3][1]/highestResource());
        fill(200,200,200);
        rect(700,500-300*resourceAmount[0]/highestResource(),50,300*resourceAmount[0]/highestResource());
        fill(200,100,0);
        rect(800,500-300*resourceAmount[1]/highestResource(),50,300*resourceAmount[1]/highestResource());
        fill(255,255,255);
        textSize(15);
        textAlign("right");
        rotateText("Plants",-60,125,520);
        rotateText("Herbivores",-60,225,520);
        rotateText("Carnivores",-60,325,520);
        rotateText("Decomposers",-60,425,520);
        rotateText("CO2",-60,725,520);
        rotateText("Soil Nutrients",-60,825,520);
        rect(75,500,800,5);
    };

    function rotateText(texts,angle,x,y){
        translate(x,y);
        rotate(angle*Math.PI/180);
        text(texts,0,0);
        rotate(-angle*Math.PI/180);
        translate(-x,-y);
    };

    draw = function(){
        if (runSim == true){
            createCanvas(window.innerWidth-15,window.innerHeight);
            scale(min(window.innerWidth/1350,window.innerHeight/800));
            background(0,0,0);
            consumeResources();
            resourceBalancing();
            organismBalancing();
            displayResources();
            displayButtons();
            displayTimerBar();

            // for(var i=0;i<4;i++){
            //     text(Math.round(organismAmount[i][0]),50,100*i+100); 
            //     text(Math.round(organismAmount[i][1]),250,100*i+100);
            // };
            // text(Math.round(resourceAmount[0]),500,100);
            // text(Math.round(resourceAmount[1]),500,200);

            textSize(20);
            fill(255,255,255);
            plastic+=0.002*pollutionSpeed*simSpeed;
            oil+=0.001*pollutionSpeed*simSpeed;
            pollutionSpeed+=pollutionSpeedMulti/Math.pow(pollutionSpeed,2)/1000*simSpeed;
            microPlastic+=plastic/1000*simSpeed;
            plastic-=plastic/1000*simSpeed;
            microPlasticEffect=1+Math.pow(microPlastic,0.75)/5;
            oilEffect=sqrt(oil/5)+1;
            timer=Math.max(0,timer-simSpeed);
            textAlign("left");
            noStroke();
            text("Microplastics are multiplying death rate by "+Math.round(microPlasticEffect*1000)/1000,100,700);
            text("Microplastics are dividing resource gain by "+Math.round(Math.pow(microPlasticEffect,0.5)*1000)/1000,100,750);
            text("Pollution speed: x"+Math.round(pollutionSpeed*1000)/1000,900,700);
            text("Oil is multiplying death rate by "+Math.round(oilEffect*1000)/1000,900,750);
        };
        console.log(runSim);
    };
};
    
function sim() {
    runSim = true;
    organismAmount=[[500,5000],[100,1000],[20,200],[50,500]];
    resourceAmount=[10000,5000];
    temp=0;
    microPlastic=0;
    plastic=0;
    oil=0;
    pollutionSpeed=1;
    pollutionSpeedMulti=1;
    microPlasticEffect=1;
    oilEffect=1;
    timer=0;
    timerReq=1;
    simSpeed=10;
};

function simStop() {
    runSim = false;
    canvas.remove();
}
    //this now has more lines of code than our robotics code...
    // beep boop robot
// we should add