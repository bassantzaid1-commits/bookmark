let name = document.getElementById("name");
let link = document.getElementById("link");
let submit = document.getElementById("submit");

// console.log(name,link,submit)

 let createArray;

if( localStorage.getItem('products')==null){
    createArray=[]
}

else{
    createArray=JSON.parse(localStorage.getItem('products'))
    display()
}


let alertBox = document.getElementById("alert-box");

function createObject() {
    let siteName = name.value.trim();
    let siteLink = link.value.trim();
    let isValid = true;
    let errorMessage = "";

 
    if (siteName.length < 3) {
        isValid = false;
        errorMessage += "Site name must contain at least 3 characters.<br>";
        name.classList.add("is-invalid");
        name.classList.remove("is-valid");
    } else {
        name.classList.add("is-valid");
        name.classList.remove("is-invalid");
    }

   
    let urlPattern = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/.*)?$/i;
    if (!urlPattern.test(siteLink)) {
        isValid = false;
        errorMessage += "Site URL must be a valid one.<br>";
        link.classList.add("is-invalid");
        link.classList.remove("is-valid");
    } else {
        link.classList.add("is-valid");
        link.classList.remove("is-invalid");
    }


    if (!isValid) {
        alertBox.innerHTML = "Site Name or Url is not valid, Please follow the rules below :<br>" + errorMessage;
        alertBox.classList.remove("d-none");
        return;
    }

    alertBox.classList.add("d-none");

    if (!siteLink.startsWith("http")) {
        siteLink = `https://${siteLink}`;
    }

    let createObj = { name: siteName, link: siteLink };
    createArray.push(createObj);
    localStorage.setItem("products", JSON.stringify(createArray));
    display();
    clear();
}


// function clear

function clear() {
    name.value = ""
    link.value = ""
}



// function read
function display() {
    let cartona = ``


    for (let i = 0; i < createArray.length; i++) {

        cartona += `
    
    <tr class="fw-bold">
                            <td>${i}</td>
                            <td>${createArray[i].name}</td>
                            <td><button  id="visit">
                                    <i class="fa-solid fa-eye "></i>
                                    Visit
                                </button></td>
                            <td>
                                <button onclick="deleteProduct(${i})" id="trash">
                                    <i class="fa-solid fa-trash"></i>
                                    Delete
                                </button>
                            </td>

                        </tr>
    
    `



    }

    document.getElementById("tbody").innerHTML=(cartona)
}



function deleteProduct(deletIndex){

createArray.splice(deletIndex, 1)
display()

}



function display() {
    let cartona = ``;

    for (let i = 0; i < createArray.length; i++) {
        cartona += `
        <tr class="fw-bold">
            <td>${i + 1}</td>
            <td>${createArray[i].name}</td>
            <td>
                <button id="visit" class="btn btn-success" onclick="window.open('${createArray[i].link}', '_blank')">
                    <i class="fa-solid fa-eye"></i> Visit
                </button>
            </td>
            <td>
                <button onclick="deleteProduct(${i})" id="trash" class="btn btn-danger">
                    <i class="fa-solid fa-trash"></i> Delete
                </button>
            </td>
        </tr>
        `;
    }

    document.getElementById("tbody").innerHTML = cartona;
}



//validation 
name.addEventListener("input", function () {
  if (name.value.trim().length >= 3) {
    name.classList.add("is-valid");
    name.classList.remove("is-invalid");
  } else {
    name.classList.add("is-invalid");
    name.classList.remove("is-valid");
  }
});

link.addEventListener("input", function () {
  let pattern = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/.*)?$/i;
  if (pattern.test(link.value.trim())) {
    link.classList.add("is-valid");
    link.classList.remove("is-invalid");
  } else {
    link.classList.add("is-invalid");
    link.classList.remove("is-valid");
  }
});




const modal = document.getElementById("myModal");
const openBtn = document.getElementById("openModal");
const closeBtn = document.querySelector(".close");

openBtn.onclick = () => {
  modal.style.display = "flex";
};

closeBtn.onclick = () => {
  modal.style.display = "none";
};

window.onclick = (e) => {
  if (e.target == modal) {
    modal.style.display = "none";
  }
};
