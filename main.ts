let _: music.Playable = null
let _2: music.Playable = null
function ב () {
    music.play(_, music.PlaybackMode.UntilDone)
    basic.pause(500)
    music.play(_2, music.PlaybackMode.UntilDone)
    basic.pause(500)
    music.play(_2, music.PlaybackMode.UntilDone)
    basic.pause(500)
    music.play(_2, music.PlaybackMode.UntilDone)
    basic.pause(2000)
}
input.onButtonPressed(Button.A, function () {
    א()
    ב()
    א()
})
function א () {
    music.play(_2, music.PlaybackMode.UntilDone)
    basic.pause(500)
    music.play(_, music.PlaybackMode.UntilDone)
    basic.pause(2000)
}
basic.forever(function () {
    _2 = music.tonePlayable(523, music.beat(BeatFraction.Half))
    _ = music.tonePlayable(523, music.beat(BeatFraction.Double))
})
