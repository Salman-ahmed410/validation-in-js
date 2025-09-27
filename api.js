function myfunction() {
    var inpobj = document.getElementById("id1");
    if (!inpobj.checkValidity()) {
        document.getElementById("result").innerHTML = inpobj.validationmessage;
    } else{
          document.getElementById("result").innerHTML = "input okay";
    }
}