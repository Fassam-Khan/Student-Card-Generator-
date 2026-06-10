let studentName = document.getElementById("name")
let fatherName = document.getElementById("fatherName")
let cnic = document.getElementById("cnic")
let exampleInputEmail1 = document.getElementById("exampleInputEmail1")
let exampleInputPassword1 = document.getElementById("exampleInputPassword1")
let exampleInputPassword2 = document.getElementById("exampleInputPassword2")
let exampleCheck1 = document.getElementById("exampleCheck1")
let fileInput = document.getElementById("file")
let card = document.getElementById("profileCard")

let studentData = {}
let imageUrl = ""



  fileInput.addEventListener("change", function () {
    let file = this.files[0]
    if(file){
        imageUrl = URL.createObjectURL(file)
        console.log("Image Url ", imageUrl)
    }
    
  })



function errorFunc(iconName, errorTitle, errorText) {
    Swal.fire({
        icon: iconName,
        title: errorTitle,
        text: errorText,
    });
}

function formHandler(e) {
    e.preventDefault()

    let nameValue = studentName.value.trim()

    let fatherValue = fatherName.value.trim()
    let cnicValue = cnic.value.trim()
    let emailValue = exampleInputEmail1.value.trim()
    let passValue = exampleInputPassword1.value.trim()
    let confirmPassValue = exampleInputPassword2.value.trim()
    let checkValue = exampleCheck1.checked


    if (!nameValue) return errorFunc("error", "Oops", "Enter name")
    if (!fatherValue) return errorFunc("error", "Oops", "Enter father name")
    if (!cnicValue) return errorFunc("error", "Oops", "Enter CNIC")
    if (!emailValue) return errorFunc("error", "Oops", "Enter email")
    if (!passValue) return errorFunc("error", "Oops", "Enter password")

    if (passValue !== confirmPassValue) {
        return errorFunc("error", "Oops", "Password did not match")
    }


   studentData.fullName = nameValue
   studentData.fatherName =fatherValue
   studentData.cnic =cnicValue
   studentData.email = emailValue
   studentData.password = passValue
   studentData.check = checkValue
   studentData.profileImagge = imageUrl

    console.log({
        nameValue,
        fatherValue,
        cnicValue,
        emailValue,
        passValue,
        checkValue
    })

    errorFunc("success", "Success", "Student Created Successfully")
    generateID(studentData)
    console.log(studentData);

    document.getElementById("studentForm").reset()
}

function downloadPDF() {
    let card = document.getElementById("profileCard")

    html2canvas(card).then(canvas => {
        let imgData = canvas.toDataURL("image/png")

        let { jsPDF } = window.jspdf
        let pdf = new jsPDF("p", "mm", "a4")

        let imgWidth = 190
        let imgHeight = (canvas.height * imgWidth) / canvas.width

        pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight)
        pdf.save("student-card.pdf")
    })
}

function generateID (studentData) {
card.innerHTML = `    <div class="log">
    <img src="/Images/logo.png" width="100" alt="">
</div>

<!-- profile pic sec  -->
<div class="profile-sec">
    <div class="profile-title">
        <h4>SAYLANI MASS IT <br> TRAINING PROGRAM</h4>
    </div>
    <div>
        <div class="profile-pic">
            <img src=${studentData.profileImagge} alt="">
        </div>
        <div>
            <p>${studentData.fullName}</p>
        </div>
    </div>
</div>

<!-- course sec  -->
<div>
    <p>Modern Web Application</p>
</div>

<!-- batch Number  -->
<div>
    <p>WMA-4501151</p>
</div>
<button onclick="downloadPDF()">Download PDF</button>`

    
}