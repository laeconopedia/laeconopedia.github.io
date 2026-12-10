document.getElementById("bttn").addEventListener("click", function() {
    let CI = parseFloat(document.getElementById("i1").value) || 0;
    let AM = parseFloat(document.getElementById("i2").value) || 0;
    let RA = parseFloat(document.getElementById("i3").value) || 100;
    let D = parseFloat(document.getElementById("i4").value) || 0;
    console.log(CI)
    document.getElementById("r1").textContent = ((CI*((1+RA/1200)**(D*12)))+AM*(((1+RA/1200)**(D*12)-1)/(RA/1200))).toFixed(2)+"€";
    document.getElementById("r2").textContent = (12*AM*D+CI).toFixed(2)+"€"; 
    document.getElementById("r3").textContent = ((CI*((1+RA/1200)**(D*12)))+AM*(((1+RA/1200)**(D*12)-1)/(RA/1200))-(12*AM*D+CI)).toFixed(2)+"€";
});