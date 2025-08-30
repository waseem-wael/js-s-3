// document.getElementById('nameBookMark');
// document.getElementById('urlBookMark');

var webNameInput = document.getElementById('nameBookMark');
var webLinkInput = document.getElementById('urlBookMark');
var myLayer = document.getElementById('myLayer')



// Array [ object{} , object{} ]
var groupWebsites = [];

if (localStorage.getItem('groupWebsites') != null) {

    groupWebsites = JSON.parse(localStorage.getItem('groupWebsites'))
    displayWebsite()
}




// Display Website Function
function displayWebsite() {
    box = ``

    for (var i = 0; i < groupWebsites.length; i++) {
        box += `
        <div class="my-card col-md-6 col-lg-4 p-4 ">
            <div class="inner row text-center p-4 g-4 bg-white rounded-3 shadow-lg">
                <span class="fs-6 fw-medium">Index : ${i + 1}</span>
                <span class="fs-6 fw-medium overflow-hidden">Web Name : ${groupWebsites[i].name}</span>
                <div class="btns">
                    <button onclick="visitWebsite(${i})" type="button" class="btn btn-outline-success fs-6 fw-medium m-2 px-3"><i
                            class="fa-regular fa-eye"></i> Visit</button>
                    <button onclick="deleteWebsite(${i + 1})" type="button" class="btn btn-outline-danger fs-6 fw-medium m-2 "><i class="fa-solid fa-trash"></i>
                        Delete</button>
                </div>
            </div>
        </div>

        `
    }

    document.getElementById('groupCcards').innerHTML = box
}


// Creat New Website Function
function addWebsite() {

    if (validatName() && validatLink()){
        // Object
        var website = {
            name: webNameInput.value,
            link: webLinkInput.value,
        }

        // Push To Array [{}]
        groupWebsites.push(website);

        // Local Storage
        localStorage.setItem('groupWebsites', JSON.stringify(groupWebsites))

        // Display The Websites
        displayWebsite()

        // Clear Inputs
        clearForm()
    }
    else {
        
        myLayer.classList.remove('d-none')
    }

}






// Close Layer
var closeIcon = document.getElementById('closeIcon')
closeIcon.addEventListener('click', function() {
    myLayer.classList.add('d-none')
})

// Regex Name Function
function validatName() {
    var regexN = /^[a-zA-Z]{3,12}$/
    var alertNameMessage = document.getElementById('alertNameMessage')

    if (regexN.test(webNameInput.value)) {
        webNameInput.classList.add('is-valid')
        webNameInput.classList.remove('is-invalid')
        alertNameMessage.classList.add('d-none')
        return true
    }
    else {
        webNameInput.classList.add('is-invalid')
        webNameInput.classList.remove('is-valid')
        alertNameMessage.classList.remove('d-none')
        return false
    }
}

// Regex Link Function
function validatLink() {
    var regexL = /^(www\.)?[A-Za-z]{3,12}\.(com|net|org|io|eg|online)$/;
    var alertLinkMessage = document.getElementById('alertLinkMessage')

    if (regexL.test(webLinkInput.value)) {
        webLinkInput.classList.add('is-valid')
        webLinkInput.classList.remove('is-invalid')
        alertLinkMessage.classList.add('d-none')
        return true
    }
    else {
        webLinkInput.classList.remove('is-valid')
        webLinkInput.classList.add('is-invalid')
        alertLinkMessage.classList.remove('d-none')
        return false
    }
}

// Clear Function
function clearForm() {
    webNameInput.value = '';
    webLinkInput.value = '';
}

// Delete Website Function
function deleteWebsite(index) {
    index -= 1
    groupWebsites.splice(index, 1)
    localStorage.setItem('groupWebsites', JSON.stringify(groupWebsites))
    displayWebsite()
}

// Visit Websiti Function
function visitWebsite(index) {
    let link = groupWebsites[index].link;
    if (!link.startsWith("http://") && !link.startsWith("https://")) {
        link = "https://" + link;
    }
    window.open(link, "_blank"); 
}