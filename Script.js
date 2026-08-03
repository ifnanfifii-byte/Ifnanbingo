function displayFileName() {
    const input = document.getElementById('file-upload');
    const fileNameDiv = document.getElementById('file-name');
    
    if (input.files.length > 0) {
        fileNameDiv.textContent = "የተመረጠ ፋይል: " + input.files[0].name;
        fileNameDiv.style.color = "#28a745";
    } else {
        fileNameDiv.textContent = "ምንም ፋይል አልተመረጠም";
        fileNameDiv.style.color = "#666";
    }
}

function uploadFile() {
    const input = document.getElementById('file-upload');
    if (input.files.length === 0) {
        alert("እባክዎ መጀመሪያ ፋይል ይምረጡ!");
        return;
    }
    alert("ፋይሉ በተሳካ ሁኔታ ተጭኗል: " + input.files[0].name);
}
