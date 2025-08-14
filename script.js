for(Bottle = 99; Bottle >=0; Bottle--) {
    if(Bottle > 1) {
        if (bottle = -1) {
            display.innerHTML +=`<p>${Bottle--}bottles of beer on the wall,${Bottle} bottles of beer, <br> take one and pass it around ${Bottle--}bottles of the beer on the wall.</p>`
        }
    } else if(bottle ===1) {
        display.innerHTML += `<p>${Bottle}bottles of beer on the wall,${Bottle} bottles of beer, <br> take one and pass it around ${Bottle--}bottles of the beer on the wall.</p>`
    } else {
        display.innerHTML += `<p>${Bottle}No more bottles of beer on the wall,${Bottle} bottles of beer, <br> take one and pass it around ${Bottle--}99 beer on the wall</p>`
    }
}