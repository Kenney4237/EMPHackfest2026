let runSim = false; //Fix the sim speed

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
    simSpeed=1;

    organismAmount=[4000,2000,1000,1500];
    resourceAmount=[10000,5000];
    function totalResources(){
        return organismAmount[0]+organismAmount[1]+organismAmount[2]+organismAmount[3]+resourceAmount[0]+resourceAmount[1];
    }
    function highestResource(){
        return Math.max(organismAmount[0],organismAmount[1],organismAmount[2],organismAmount[3],resourceAmount[0],resourceAmount[1])
    }

    function consumeResources(){
        temp=min(organismAmount[0],resourceAmount[0])/400/Math.pow(microPlasticEffect,0.5)*simSpeed;
        organismAmount[0]+=temp;
        resourceAmount[0]-=temp;
        temp=min(organismAmount[1],organismAmount[0]/2)/400/Math.pow(microPlasticEffect,0.5)*simSpeed;
        organismAmount[1]+=temp;
        organismAmount[0]-=temp;
        temp=min(organismAmount[2],organismAmount[1]/4)/400/Math.pow(microPlasticEffect,0.5)*simSpeed;
        organismAmount[2]+=temp;
        organismAmount[1]-=temp;
        temp=min(organismAmount[3]*4,resourceAmount[1]/4)/400/Math.pow(microPlasticEffect,0.5)*simSpeed;
        organismAmount[3]+=temp;
        resourceAmount[1]-=temp;
    };

    function resourceBalancing(){
        for(var i=0;i<4;i++){
            resourceAmount[0]+=simSpeed*organismAmount[i]/2000;
            organismAmount[i]-=simSpeed*organismAmount[i]/2000;
            resourceAmount[1]+=simSpeed*organismAmount[i]/3000*microPlasticEffect*oilEffect;
            organismAmount[i]-=simSpeed*organismAmount[i]/3000*microPlasticEffect*oilEffect;
        };
    };

    function mouseInRange(x1,y1,x2,y2){
        return (mouseX/min(window.innerWidth/1350,window.innerHeight/800)<x2&&mouseX/min(window.innerWidth/1350,window.innerHeight/800)>x1&&mouseY/min(window.innerWidth/1350,window.innerHeight/800)<y2&&mouseY/min(window.innerWidth/1350,window.innerHeight/800)>y1)
    };

    mouseReleased = function(){
        if(runSim==true){
            if(timer<=0){
                if (mouseInRange(1100,100,1300,250)){
                    if(simSettings[1]){
                        microPlastic-=Math.min(1,microPlastic);
                    }else{
                        microPlastic-=Math.min(0.5,microPlastic);
                    };
                    timer=40;
                    timerReq=40;
                };
                if (mouseInRange(1100,300,1300,450)){
                    if(simSettings[1]){
                        oil-=oil/(oil+1);
                    }else{
                        oil-=oil/(oil+1)/2;
                    };
                    timer=60;
                    timerReq=60;
                };
                if (mouseInRange(1100,500,1300,650)){
                    if(simSettings[2]){
                        pollutionSpeed*=0.98;
                        pollutionSpeedMulti*=0.95;
                    }else{
                        pollutionSpeed*=0.95;
                        pollutionSpeedMulti*=0.98;
                    };
                    timer=100;
                    timerReq=100;
                };
            };
            if (mouseInRange(25,750,50,775)){
                simSpeed=1;
            };
            if (mouseInRange(75,750,100,775)){
                simSpeed=3
            };
            if (mouseInRange(125,750,150,775)){
                simSpeed=10;
            };
            if (mouseInRange(175,750,200,775)){
                simSpeed=30;
            };
        };
        if(runSettings==true){
            if(mouseInRange(400,600,950,700)){
                simSettings[3]=!simSettings[3];
            };
            if(mouseInRange(100,100,400,300)){
                simSettings[0]=!simSettings[0];
            };
            if(mouseInRange(500,100,800,300)){
                simSettings[1]=!simSettings[1];
            };
            if(mouseInRange(900,100,1200,300)){
                simSettings[2]=!simSettings[2];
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
        if(simSettings[3]){
            strokeWeight(5);
            fill(0,0,0);
            stroke(0,255,0);
            rect(1100,100,200,550);
            textSize(15);
            textAlign("center");
            noStroke();
            fill(255,255,255);
            text("Disabled",1200,375);
        }else{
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
        };
    }

    function displayResources(){
        noStroke();
        textAlign("center");
        textSize(40);
        fill(255,255,255);
        text("Organic Matter",275,100);
        text("Non-organic Matter",775,100);
        fill(0,200,0);
        rect(100,500-300*organismAmount[0]/highestResource(),50,300*organismAmount[0]/highestResource());
        fill(50,50,255);
        rect(200,500-300*organismAmount[1]/highestResource(),50,300*organismAmount[1]/highestResource());
        fill(220,0,0);
        rect(300,500-300*organismAmount[2]/highestResource(),50,300*organismAmount[2]/highestResource());
        fill(120,120,120);
        rect(400,500-300*organismAmount[3]/highestResource(),50,300*organismAmount[3]/highestResource());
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

    function drawSettingsButtons(){
        strokeWeight(5);
        stroke(0,255,0);
        fill(0,0,0);
        rect(400,600,550,100);
        rect(100,100,300,200);
        rect(500,100,300,200);
        rect(900,100,300,200);
        noStroke();
        textSize(25);
        fill(255,255,255);
        textAlign("center");
        text("Auto Mode",675,625);
        if(simSettings[3]){
            text("On",675,675);
        }else{
            text("Off",675,675);
        };
        text("Pollution",250,140);
        if(simSettings[0]){
            text("High",250,225);
        }else{
            text("Low",250,225);
        };
        text("Controls how much oil and microplastics are released into the water",100,320,300);
        text("Solution Effectiveness",650,140);
        if(simSettings[1]){
            text("High",650,225);
        }else{
            text("Low",650,225);
        };
        text("Controls how much oil and microplastics are removed from the water",500,320,300);
        text("Public Awareness",1050,140);
        if(simSettings[2]){
            text("High",1050,225);
        }else{
            text("Low",1050,225);
        };
        text("Controls how much of a permanent effect reducing pollution has",900,320,300);
    };

    function displaySpeedButtons(){
        for (var i=0;i<4;i++){
            strokeWeight(4);
            fill(0,0,0);
            stroke(150,150,150);
            rect(25+50*i,750,25,25);
        };
        textAlign("center");
        noStroke();
        fill(255,255,255);
        textSize(12);
        text("x1",37.5,765);
        text("x3",87.5,765);
        text("x10",137.5,765);
        text("x30",187.5,765);
        textSize(25);
        text("Speed: x"+simSpeed,112.5,740);
    };
    function autoModeActions(){
        if(simSettings[1]){
            microPlastic-=Math.min(simSpeed/120,microPlastic);
            oil-=oil/(oil+1)/180*simSpeed;
        }else{
            microPlastic-=Math.min(simSpeed/240,microPlastic);
            oil-=oil/(oil+1)/360*simSpeed;
        };
        if(simSettings[2]){
            pollutionSpeed*=Math.pow(0.98,simSpeed/300);
            pollutionSpeedMulti*=Math.pow(0.95,simSpeed/300);
        }else{
            pollutionSpeed*=Math.pow(0.95,simSpeed/300);
            pollutionSpeedMulti*=Math.pow(0.98,simSpeed/300);
        };
    }
    
    draw = function(){
        if (runSettings == true){
            createCanvas(window.innerWidth-15,window.innerHeight-15);
            scale(min(window.innerWidth/1350,window.innerHeight/800));
            background(0,0,0);
            drawSettingsButtons();
        };
        if (runSim == true){
            createCanvas(window.innerWidth-15,window.innerHeight-15);
            scale(min(window.innerWidth/1350,window.innerHeight/800));
            background(0,0,0);
            consumeResources();
            resourceBalancing();
            displayResources();
            displayButtons();
            displayTimerBar();
            displaySpeedButtons();
            if(simSettings[3]){
                autoModeActions();
            };

            // for(var i=0;i<4;i++){
            //     text(Math.round(organismAmount[i][0]),50,100*i+100); 
            //     text(Math.round(organismAmount[i][1]),250,100*i+100);
            // };
            // text(Math.round(resourceAmount[0]),500,100);
            // text(Math.round(resourceAmount[1]),500,200);

            textSize(20);
            fill(255,255,255);
            if(simSettings[0]){
                plastic+=0.002*pollutionSpeed*simSpeed;
                oil+=0.001*pollutionSpeed*simSpeed;
            }else{
                plastic+=0.001*pollutionSpeed*simSpeed;
                oil+=0.0005*pollutionSpeed*simSpeed;
            };
            pollutionSpeed+=pollutionSpeedMulti/Math.pow(pollutionSpeed,2)/1000*simSpeed;
            microPlastic+=plastic/1000*simSpeed;
            plastic-=plastic/1000*simSpeed;
            microPlasticEffect=1+Math.pow(microPlastic,0.75)/5;
            oilEffect=sqrt(oil/5)+1;
            timer=Math.max(0,timer-simSpeed);
            textAlign("left");
            noStroke();
            text("Microplastics are multiplying death rate by "+Math.round(microPlasticEffect*1000)/1000,300,700);
            text("Microplastics are dividing resource gain by "+Math.round(Math.pow(microPlasticEffect,0.5)*1000)/1000,300,750);
            text("Pollution speed: x"+Math.round(pollutionSpeed*1000)/1000,900,700);
            text("Oil is multiplying death rate by "+Math.round(oilEffect*1000)/1000,900,750);
        };
    };
};

function sim() {
    runSim = true;
    organismAmount=[4000,2000,1000,1500];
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
    simSpeed=1;
};

function simStop() {
    runSim = false;
    canvas.remove();
}
    //this now has more lines of code than our robotics code...
    // beep boop robot
