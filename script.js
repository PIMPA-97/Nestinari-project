const portalBtn = document.getElementById("portalBtn");

portalBtn.addEventListener("click", () => {

    document.getElementById("history")
    .scrollIntoView({
        behavior:"smooth"
    });

});

function showMessage(){

    alert(
        "Според легендите само смелите могат да преминат през огнения кръг на нестинарите!"
    );

}