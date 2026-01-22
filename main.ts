kitronik_halo_hd.listenForClap(1, 1, function () {
    haloDisplay.showRainbow(1, 360)
    for (let index = 0; index < 10; index++) {
        haloDisplay.rotate(1)
        haloDisplay.show()
        haloDisplay.clear()
    }
})
input.onSound(DetectedSound.Loud, function () {
    haloDisplay.showRainbow(1, 360)
    haloDisplay.rotate(1)
    haloDisplay.show()
    haloDisplay.clear()
})
let haloDisplay: kitronik_halo_hd.ZIPHaloHd = null
haloDisplay = kitronik_halo_hd.createZIPHaloDisplay(60)
haloDisplay.showColor(kitronik_halo_hd.colors(ZipLedColors.White))
kitronik_halo_hd.setClapSensitivity(80)
input.setSoundThreshold(SoundThreshold.Loud, 150)
basic.forever(function () {
    basic.showIcon(IconNames.Heart)
})
