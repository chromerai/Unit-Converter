/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/


const conversionFactors = {
    length: {
        unitA: 'meters',
        unitB: 'feet',
        factor: 3.281
    },
    volume: {
        unitA: 'liters',
        unitB: 'gallons',
        factor: 0.264
    },
    mass: {
        unitA: 'kilograms',
        unitB: 'pounds',
        factor: 2.204
    }
}

function handleConversions() {
    inputNum = document.getElementById("input-num")

    const valueStr = inputNum.value;

    if(valueStr === "" || isNaN(valueStr)) {
        alert("Please enter a valid number")
        return
    }

    const valueNum = Number(valueStr)
    let storeConversions = [];
    for(const [key, value] of Object.entries(conversionFactors)){
        storeConversions.push({
            id: `container-${key}`,
            category: `${key}`,
            conversionAtoB: `${valueNum} ${value.unitA} = ${ ( valueNum * value.factor ).toFixed(3) } ${value.unitB}`,
            conversionBToA: `${valueNum} ${value.unitB} = ${ ( valueNum / value.factor ).toFixed(3) } ${value.unitA}`,
        })
    }


    storeConversions.forEach(result => {
        const containerContent = document.querySelector(`#${result.id} .container-content`)
        if(containerContent){
        containerContent.textContent = `${result.conversionAtoB} | ${result.conversionBToA}`
        } else {
            console.log(`error: could not find the content div for id: ${result.id}`)
        }
    });
    
}


const  convertBtn = document.getElementById("btn")
convertBtn.addEventListener('click', handleConversions)

const inputField = document.getElementById("input-num")
inputField.addEventListener('keydown', function(event) {
    if(event.key === 'Enter') {
        handleConversions();
    }
})