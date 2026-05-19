const text = "Future Frontend Developer";

let index = 0;

function typeText(){

    document.getElementById("typing").innerHTML += text.charAt(index);

    index++;

    if(index < text.length){
        setTimeout(typeText,100);
    }
}

typeText();