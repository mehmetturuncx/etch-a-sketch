function createGrid(gridNumber){
    const container = document.getElementById("container")

    container.innerHTML = ""

    const gridSize = document.getElementById("currentGridSize")
    gridSize.textContent = "Grid Size: " + gridNumber + "x"+gridNumber

    const containerWidth = 560
    let squareSize = containerWidth / gridNumber

    for(let i=1;i<=gridNumber*gridNumber;i++){
        const square = document.createElement("div")
        square.classList.add("square")
        square.addEventListener("mouseenter",() => paintBackground(square))

        square.style.width = squareSize + "px"
        square.style.height = squareSize + "px"
        square.style.flexGrow = "0"
        square.style.flexShrink = "0"

        container.appendChild(square)
    } 
}

function paintBackground(square){
    let num = parseInt(Math.random() * 10)
    switch (num){
        case 0: square.style.backgroundColor = "red" 
        break;
        case 2: square.style.backgroundColor = "blue" 
        break;
        case 3: square.style.backgroundColor = "green" 
        break;
        case 4: square.style.backgroundColor = "pink" 
        break;
        case 5: square.style.backgroundColor = "orange" 
        break;
        case 6: square.style.backgroundColor = "yellow" 
        break;
        case 7: square.style.backgroundColor = "brown" 
        break;
        case 8: square.style.backgroundColor = "purple" 
        break;
        case 9: square.style.backgroundColor = "aqua" 
        break;
    }
}

createGrid(16)

function changeGrid(gridNumber){
    const container = document.getElementById("container")
    
    gridNumber = prompt("Enter the number of squares per side you want: ")
    if(gridNumber>100){
        alert("Max value of squares is 100")
        return
    }
    if(gridNumber<=0){
        alert("Least value is 1")
        return
    }

    createGrid(gridNumber)
}

function resetGrid(){
    document.querySelectorAll(".square").forEach(square => {
        square.style.backgroundColor = ""
    }); 
}