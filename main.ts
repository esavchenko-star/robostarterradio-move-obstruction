function MoveTurn () {
    MoveForward()
    TurnLeft90()
}
function TurnLeft90 () {
    Kitronik_Move_Motor.spin(Kitronik_Move_Motor.SpinDirections.Left, 20)
    for (let index = 0; index < 1; index++) {
        Kitronik_Move_Motor.soundSiren(Kitronik_Move_Motor.OnOffSelection.On)
        basic.showLeds(`
            # . . . #
            . . # . .
            . # # # .
            . . # . .
            # . . . #
            `)
        basic.clearScreen()
        basic.pause(100)
        Kitronik_Move_Motor.soundSiren(Kitronik_Move_Motor.OnOffSelection.Off)
    }
    Kitronik_Move_Motor.stop()
}
function UTurn () {
    Kitronik_Move_Motor.soundSiren(Kitronik_Move_Motor.OnOffSelection.On)
    Kitronik_Move_Motor.spin(Kitronik_Move_Motor.SpinDirections.Right, 23)
    basic.pause(800)
    Kitronik_Move_Motor.stop()
    Kitronik_Move_Motor.soundSiren(Kitronik_Move_Motor.OnOffSelection.Off)
}
function TurnRight90 () {
    Kitronik_Move_Motor.spin(Kitronik_Move_Motor.SpinDirections.Right, 20)
    basic.pause(500)
    Kitronik_Move_Motor.stop()
}
function MoveForward () {
    Kitronik_Move_Motor.move(Kitronik_Move_Motor.DriveDirections.Forward, 40)
    basic.pause(835)
    Kitronik_Move_Motor.stop()
}
MoveForward()
for (let index = 0; index < 3; index++) {
    TurnLeft90()
    MoveForward()
    UTurn()
    MoveForward()
}
TurnLeft90()
MoveForward()
Kitronik_Move_Motor.stop()
