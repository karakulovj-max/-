forever{
    let temp = input.temperature()
    let moist = pins.analogReadPin(P1)
    let moist_percent = (1023 - moist) / 1023 * 100

    basic.showString("T:" + temp + " M:" + moist_percent)

    if (temp > 30 && moist_percent < 50) {
        pins.digitalWritePin(P2, 1)
        basic.showString("M")   // Mixing
        basic.pause(3000)
        pins.digitalWritePin(P2, 0)
        basic.clearScreen()
    } else {
        pins.digitalWritePin(P2, 0)
        basic.showString("O")   // OK
    }
}

