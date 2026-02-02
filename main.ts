let set_hands_to = 0
input.onGesture(Gesture.Shake, function () {
    set_hands_to = randint(1, 3)
    if (set_hands_to == 1) {
        basic.showLeds(`
            . . # . .
            . # # # .
            . # # # .
            . # . # .
            . . . . .
            `)
        music.playSoundEffect(music.createSoundEffect(WaveShape.Noise, 5000, 1, 255, 255, 1000, SoundExpressionEffect.Vibrato, InterpolationCurve.Logarithmic), SoundExpressionPlayMode.UntilDone)
    } else if (set_hands_to == 2) {
        basic.showLeds(`
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            `)
        music.playSoundEffect(music.createSoundEffect(WaveShape.Sawtooth, 1, 198, 254, 254, 933, SoundExpressionEffect.Vibrato, InterpolationCurve.Curve), SoundExpressionPlayMode.UntilDone)
    } else {
        basic.showLeds(`
            # . . . #
            . # . # .
            . . # . .
            # # . # #
            # # . # #
            `)
        music.playSoundEffect(music.createSoundEffect(WaveShape.Square, 1, 1145, 255, 255, 1000, SoundExpressionEffect.Warble, InterpolationCurve.Logarithmic), SoundExpressionPlayMode.UntilDone)
    }
})
