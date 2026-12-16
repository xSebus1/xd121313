function Info(info1, info2) {
    this.info1 = info1
    this.info2 = info2

    this.info123 = function (){
        console.log(`Info1 - ${this.info1}, i info2 to - ${this.info2}`)
    }
}

function Czlowiek1(imie, wiek) {
    this.wiek = wiek
    this.imie = imie

    this.wiekReturn = function () {
        return this.wiek;
    }

}

const Wiek1 = new Czlowiek1("nwm", 12)
const Wiek2 = new Czlowiek1("nwm1", 17)
const Wiek3 = new Czlowiek1("nwm23", 15)

let array = [Wiek1, Wiek2, Wiek3]

console.log(array.sort())