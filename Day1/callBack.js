let browser = "chrome";

function checkBrowserVersion(cb){

    setTimeout(()=>{
        cb(browser);
    },2000);
}

function displayBrowserVersion(version){
    console.log("Browser Version is", version);
}

checkBrowserVersion(displayBrowserVersion);