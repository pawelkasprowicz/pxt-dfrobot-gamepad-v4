/**
 * DFRobot GamePad V4.0
 * Complete hardware test
 * Library version 0.5.4
 */

let strength = 100
let reverseX = false
let reverseY = false
let response = 0
let deadZone = 10

// Button A - vibration on

dfGamepad.onButton(dfGamepad.GamepadButton.A, dfGamepad.ButtonEvent.Pressed, function () {
    dfGamepad.vibrationOn()
    basic.showString("A")
})

// Button B - vibration off

dfGamepad.onButton(dfGamepad.GamepadButton.B, dfGamepad.ButtonEvent.Pressed, function () {
    dfGamepad.vibrationOff()
    basic.showString("B")
})

// Forward - increase vibration strength

dfGamepad.onButton(dfGamepad.GamepadButton.E, dfGamepad.ButtonEvent.Pressed, function () {
    strength = Math.min(100, strength + 10)
    dfGamepad.setVibrationStrength(strength)
    serial.writeValue("VIBRATION", strength)
    basic.showNumber(strength)
})

// Backward - decrease vibration strength

dfGamepad.onButton(dfGamepad.GamepadButton.C, dfGamepad.ButtonEvent.Pressed, function () {
    strength = Math.max(0, strength - 10)
    dfGamepad.setVibrationStrength(strength)
    serial.writeValue("VIBRATION", strength)
    basic.showNumber(strength)
})

// Left - invert X axis

dfGamepad.onButton(dfGamepad.GamepadButton.F, dfGamepad.ButtonEvent.Pressed, function () {
    reverseX = !reverseX
    dfGamepad.invertXAxis(reverseX)
    serial.writeValue("INVERT X", reverseX ? 1 : 0)
    basic.showArrow(ArrowNames.West)
})

// Right - invert Y axis

dfGamepad.onButton(dfGamepad.GamepadButton.D, dfGamepad.ButtonEvent.Pressed, function () {
    reverseY = !reverseY
    dfGamepad.invertYAxis(reverseY)
    serial.writeValue("INVERT Y", reverseY ? 1 : 0)
    basic.showArrow(ArrowNames.East)
})

// Z pressed - timed vibration

dfGamepad.onButton(dfGamepad.GamepadButton.Z, dfGamepad.ButtonEvent.Pressed, function () {
    basic.showIcon(IconNames.Heart)
    dfGamepad.vibrate(300)
})

// Z held - change joystick response

dfGamepad.onButton(dfGamepad.GamepadButton.Z, dfGamepad.ButtonEvent.Held, function () {
    response = (response + 1) % 3

    if (response == 0) {
        dfGamepad.setResponse(dfGamepad.ResponseMode.Linear)
        serial.writeLine("LINEAR")
        basic.showString("L")
    } else if (response == 1) {
        dfGamepad.setResponse(dfGamepad.ResponseMode.Smooth)
        serial.writeLine("SMOOTH")
        basic.showString("S")
    } else {
        dfGamepad.setResponse(dfGamepad.ResponseMode.Dynamic)
        serial.writeLine("DYNAMIC")
        basic.showString("D")
    }
})

// Z released

dfGamepad.onButton(dfGamepad.GamepadButton.Z, dfGamepad.ButtonEvent.Released, function () {
    basic.clearScreen()
})

// A held - increase dead zone

dfGamepad.onButton(dfGamepad.GamepadButton.A, dfGamepad.ButtonEvent.Held, function () {
    deadZone = Math.min(30, deadZone + 5)
    dfGamepad.setDeadZone(deadZone)
    serial.writeValue("DEAD ZONE", deadZone)
})

// B held - decrease dead zone

dfGamepad.onButton(dfGamepad.GamepadButton.B, dfGamepad.ButtonEvent.Held, function () {
    deadZone = Math.max(0, deadZone - 5)
    dfGamepad.setDeadZone(deadZone)
    serial.writeValue("DEAD ZONE", deadZone)
})

// Initial configuration

dfGamepad.calibrate()
dfGamepad.setDeadZone(10)
dfGamepad.setResponse(dfGamepad.ResponseMode.Linear)
dfGamepad.invertXAxis(false)
dfGamepad.invertYAxis(false)
dfGamepad.setVibrationStrength(100)
dfGamepad.vibrationOff()

basic.showIcon(IconNames.Yes)

serial.writeLine("==========================")
serial.writeLine("DFRobot GamePad V4.0")
serial.writeLine("Library version 0.5.4")
serial.writeLine("COMPLETE HARDWARE TEST")
serial.writeLine("==========================")

// Continuous joystick and button monitoring

basic.forever(function () {

    serial.writeLine("--------------------")

    serial.writeValue("X 100", dfGamepad.joystickX(dfGamepad.JoystickRange.Percent))
    serial.writeValue("Y 100", dfGamepad.joystickY(dfGamepad.JoystickRange.Percent))

    serial.writeValue("X 255", dfGamepad.joystickX(dfGamepad.JoystickRange.Signed255))
    serial.writeValue("Y 255", dfGamepad.joystickY(dfGamepad.JoystickRange.Signed255))

    serial.writeValue("X RAW", dfGamepad.joystickX(dfGamepad.JoystickRange.Raw))
    serial.writeValue("Y RAW", dfGamepad.joystickY(dfGamepad.JoystickRange.Raw))

    serial.writeValue("BUTTON A", dfGamepad.isPressed(dfGamepad.GamepadButton.A) ? 1 : 0)
    serial.writeValue("BUTTON B", dfGamepad.isPressed(dfGamepad.GamepadButton.B) ? 1 : 0)
    serial.writeValue("BUTTON C", dfGamepad.isPressed(dfGamepad.GamepadButton.C) ? 1 : 0)
    serial.writeValue("BUTTON D", dfGamepad.isPressed(dfGamepad.GamepadButton.D) ? 1 : 0)
    serial.writeValue("BUTTON E", dfGamepad.isPressed(dfGamepad.GamepadButton.E) ? 1 : 0)
    serial.writeValue("BUTTON F", dfGamepad.isPressed(dfGamepad.GamepadButton.F) ? 1 : 0)
    serial.writeValue("BUTTON Z", dfGamepad.isPressed(dfGamepad.GamepadButton.Z) ? 1 : 0)

    basic.pause(500)
})