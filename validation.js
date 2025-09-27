function validateform() {
    var x = document.forms["just a form"]["fname"].value;
    if (x == "" ) {
        alert("Name must be filled out");
        return false;
    }
    else document.write("name submitted")
}