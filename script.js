function validateForm() {

    var x = document.forms["myForm"]["name"].value;
    if (x == "") {
        document.write(" Please Enter Your Name ");
    }
    else{
        document.write("Name Submitted Successfully");
    }
}