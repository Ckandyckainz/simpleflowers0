let mcan = document.getElementById("mcan");
mcan.width = window.innerWidth;
mcan.height = window.innerHeight;
let mctx = mcan.getContext("2d");

// generates flowers
let colors = ["white", "black", "red", "yellow", "green", "blue"]
let flowers = [];
for (let i=0; i<Math.random()*2+8; i++) {
    let petalColors = [];
    while (petalColors.length < Math.random()*6+5) {
        let petalColor = colors[Math.floor(Math.random()*colors.length)];
        for (let k=0; k<Math.random()*4+1 && petalColors.length < 10; k++) {
            petalColors.push(petalColor);
        }
    }
    let r = (Math.random()*0.05+0.1)*mcan.height;
    flowers.push({
        id: flowers.length,
        x: Math.random()*(mcan.width-r*2)+r,
        y: Math.random()*(mcan.height-r*2)+r,
        r: r,
        petalColors: petalColors
    });
}

// places flowers
let donePlacing = false;
for (let i=0; i<100 && !donePlacing; i++) {
    donePlacing = true;
    flowers.forEach((flower1)=>{
        flowers.forEach((flower2)=>{
            if (flower1.id != flower2.id) {
                let distSquared = (flower1.x-flower2.x)**2+(flower1.y-flower2.y)**2;
                let minDistSquared = (flower1.r+flower2.r)**2;
                if (distSquared < minDistSquared) {
                    donePlacing = false;
                    flower1.x = Math.random()*(mcan.width-flower1.r*2)+flower1.r;
                    flower1.y = Math.random()*(mcan.height-flower1.r*2)+flower1.r;
                }
            }
        });
    });
}

// draws flowers
mctx.fillStyle = "gray";
mctx.fillRect(0, 0, mcan.width, mcan.height);
mctx.strokeStyle = "black";
mctx.lineWidth = 5;
flowers.forEach((flower)=>{
    for (let i=0; i<flower.petalColors.length; i++) {
        let angle = i*Math.PI*2/flower.petalColors.length;
        mctx.translate(flower.x, flower.y);
        mctx.rotate(angle);
        mctx.beginPath();
        mctx.fillStyle = flower.petalColors[i];
        mctx.ellipse(0, flower.r/2, flower.r*1.2/flower.petalColors.length, flower.r/2, 0, 0, Math.PI*2);
        mctx.fill();
        mctx.stroke();
        mctx.setTransform(1, 0, 0, 1, 0, 0);
    }
    mctx.beginPath();
    mctx.fillStyle = "#ffffc0";
    mctx.arc(flower.x, flower.y, flower.r/5, 0, Math.PI*2);
    mctx.fill();
    mctx.stroke();
});