dfGamepad.onButton(dfGamepad.GamepadButton.Z, dfGamepad.ButtonEvent.Pressed, function () {
    basic.showIcon(IconNames.Fabulous)
    basic.pause(2000)
    basic.clearScreen()
})
dfGamepad.onButton(dfGamepad.GamepadButton.C, dfGamepad.ButtonEvent.Pressed, function () {
    basic.showIcon(IconNames.TShirt)
    basic.pause(2000)
    basic.clearScreen()
})
dfGamepad.onButton(dfGamepad.GamepadButton.E, dfGamepad.ButtonEvent.Pressed, function () {
    basic.showIcon(IconNames.Angry)
    basic.pause(2000)
    basic.clearScreen()
})
led.enable(true)
led.setBrightness(255)
dfGamepad.initButtons()
