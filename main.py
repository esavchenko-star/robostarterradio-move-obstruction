def TurnLeft90():
    Kitronik_Move_Motor.spin(Kitronik_Move_Motor.SpinDirections.LEFT, 20)
    for index in range(1):
        Kitronik_Move_Motor.sound_siren(Kitronik_Move_Motor.OnOffSelection.ON)
        basic.show_leds("""
            # . . . #
            . . # . .
            . # # # .
            . . # . .
            # . . . #
            """)
        basic.clear_screen()
        basic.pause(100)
        Kitronik_Move_Motor.sound_siren(Kitronik_Move_Motor.OnOffSelection.OFF)
    Kitronik_Move_Motor.stop()
def TurnRight90():
    Kitronik_Move_Motor.spin(Kitronik_Move_Motor.SpinDirections.RIGHT, 20)
    basic.pause(500)
    Kitronik_Move_Motor.stop()
def UTurn():
    Kitronik_Move_Motor.sound_siren(Kitronik_Move_Motor.OnOffSelection.ON)
    Kitronik_Move_Motor.spin(Kitronik_Move_Motor.SpinDirections.RIGHT, 23)
    basic.pause(800)
    Kitronik_Move_Motor.stop()
    Kitronik_Move_Motor.sound_siren(Kitronik_Move_Motor.OnOffSelection.OFF)
def MoveTurn():
    MoveForward()
    TurnLeft90()
def MoveForward():
    Kitronik_Move_Motor.move(Kitronik_Move_Motor.DriveDirections.FORWARD, 40)
    basic.pause(835)
    Kitronik_Move_Motor.stop()
MoveForward()
for index2 in range(3):
    TurnLeft90()
    MoveForward()
    UTurn()
    MoveForward()
TurnLeft90()
MoveForward()
Kitronik_Move_Motor.stop()